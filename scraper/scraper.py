# Placeholder for real scraping / API aggregation.
# Replace with Playwright, Selenium, or official partner APIs.
import time, random

def search(term: str):
    time.sleep(0.1)
    return [{
        "title": f"{term} Example",
        "price": round(random.uniform(50, 150), 2),
        "vendor": "DemoVendor"
    }]

if __name__ == "__main__":
    print(search("headphones"))
