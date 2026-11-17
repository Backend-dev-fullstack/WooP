from slugify import slugify


def make_slug(name: str):
    slug = slugify(name)
    return slug
