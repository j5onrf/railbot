"""Simple calculator with add and subtract."""


def add(a, b):
    """Return the sum of a and b."""
    return a + b


def subtract(a, b):
    """Return a minus b."""
    return a - b


if __name__ == "__main__":
    print(f"add(3, 5) = {add(3, 5)}")
    print(f"subtract(5, 3) = {subtract(5, 3)}")