from playwright.sync_api import sync_playwright
import os

os.makedirs("/home/jules/verification/screenshots", exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1280, "height": 5000})
    page.goto("http://localhost:5173")
    page.wait_for_selector(".flex-col", timeout=10000)
    page.screenshot(path="/home/jules/verification/screenshots/carousel.png")
    browser.close()
