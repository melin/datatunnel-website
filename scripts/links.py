"""Validate local HTML targets without fetching external URLs."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.ids = set()
        self.links = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.add(attrs['id'])
        if tag in ('a', 'link', 'img', 'script', 'source'):
            self.links.append(attrs.get('href') or attrs.get('src', ''))


def check(root):
    pages = {p.relative_to(root).as_posix(): Page(p.read_text()) for p in root.rglob('*.html')}
    if 'index.html' not in pages:
        raise ValueError('missing home page')
    count = 0
    for name, page in pages.items():
        for link in page.links:
            u = urlsplit(urljoin('/datatunnel-website/' + name, link))
            if u.scheme or u.netloc:
                if u.hostname != 'melin.github.io':
                    continue
            route = unquote(u.path)
            if not route.startswith('/datatunnel-website/'):
                raise ValueError((name, link))
            dest = route[len('/datatunnel-website/'):] + ('index.html' if route.endswith('/') else '')
            path = (root / dest).resolve()
            if not path.is_relative_to(root.resolve()) or not path.is_file():
                raise ValueError((name, link))
            if u.fragment and dest in pages and unquote(u.fragment) not in pages[dest].ids:
                raise ValueError((name, link))
            count += 1
    print(len(pages), 'HTML pages,', count, 'internal references')


if __name__ == '__main__':
    check(Path('site/datatunnel-website'))
