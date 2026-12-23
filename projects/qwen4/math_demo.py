"""Math demo: prime checking utilities."""


def is_prime(n: int) -> bool:
    """Return True if n is prime, False otherwise."""
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    i = 3
    while i * i <= n:
        if n % i == 0:
            return False
        i += 2
    return True


if __name__ == "__main__":
    for num in (1, 2, 3, 4, 17, 25, 97, 100):
        print(f"{num}: {'prime' if is_prime(num) else 'not prime'}")