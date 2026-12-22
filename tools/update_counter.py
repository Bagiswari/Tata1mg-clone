"""Update the "Our numbers" counter above the footer from a Tata 1mg orders export.

Export the orders CSV from the Tata 1mg portal (same columns as before) and run:

    python tools/update_counter.py "C:/Users/Bagiswari/Downloads/Tata 1mg orders export.csv"

It counts, from the export:
  Customers served   different masked mobile numbers with a completed order
  Tests done         "Number of tests" in completed orders (a package counts as 1)
  Samples collected  orders with "Sample collected" = Yes
Each figure is rounded DOWN and shown with "+", so it stays true as orders grow.
The "as of" month is the latest booking date in the export.

The numbers are written into tools/partials/footer.html, then copied into every
page by sync_partials.py. Nothing is published until you commit and push.
"""
import csv
import datetime
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
FOOTER = ROOT / 'tools' / 'partials' / 'footer.html'
DEFAULT_CSV = pathlib.Path.home() / 'Downloads' / 'Tata 1mg orders export.csv'


def round_down(n):
    step = 1000 if n >= 10000 else 100 if n >= 200 else 10
    return max(step, n // step * step)


def figure(n):
    return f'{round_down(n):,}+'


def main():
    path = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_CSV
    with open(path, encoding='utf-8-sig', newline='') as f:
        rows = list(csv.DictReader(f))
    completed = [r for r in rows if r['Order status'].strip().lower() == 'completed']
    customers = len({r['Masked mobile'].strip() for r in completed})
    tests = sum(int(r['Number of tests'] or 0) for r in completed)
    samples = sum(1 for r in rows if r['Sample collected'].strip().lower() == 'yes')
    latest = max(datetime.datetime.strptime(r['Order / booking date'].strip(), '%m/%d/%Y') for r in rows)
    asof = latest.strftime('%B %Y')

    values = {'customers': figure(customers), 'tests': figure(tests), 'samples': figure(samples), 'asof': asof}
    print(f'{len(rows)} orders up to {latest:%d %b %Y}')
    print(f'  customers {customers} -> {values["customers"]}')
    print(f'  tests     {tests} -> {values["tests"]}')
    print(f'  samples   {samples} -> {values["samples"]}')
    print(f'  as of     {asof}')

    html = FOOTER.read_text(encoding='utf-8')
    for key, value in values.items():
        html, n = re.subn(rf'(data-counter="{key}">)[^<]*(<)', rf'\g<1>{value}\g<2>', html)
        if n != 1:
            sys.exit(f'Could not find the "{key}" number in {FOOTER}')
    FOOTER.write_text(html, encoding='utf-8', newline='')
    subprocess.run([sys.executable, str(ROOT / 'tools' / 'sync_partials.py')], check=True, stdout=subprocess.DEVNULL)
    print('Updated the footer on every page. Check, then commit and push.')


if __name__ == '__main__':
    main()
