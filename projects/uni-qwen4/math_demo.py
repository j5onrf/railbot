import math


def is_prime(n):
    """Return True if n is prime, False otherwise."""
    if n < 2:
        return False
    if n <= 3:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 2
    return True


if __name__ == "__main__":
    for num in [1, 2, 17, 25, 97, 113]:
        print(f"{num}: {is_prime(num)}")
