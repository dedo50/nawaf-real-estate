# Nawaf Bin Mulafikh Real Estate

موقع شركة نواف بن ملافخ العقارية في المدينة المنورة. يتيح للزائر تصفّح المشاريع السكنية والتجارية، وعرض تفاصيل كل مشروع، وتجهيز استفسار عبر تطبيق البريد.

A bilingual real estate portfolio for a Madinah-based developer. Visitors can switch between Arabic and English, filter projects by category and open project details.

![Project photography](images/df48aad8-7adc-489a-a622-577533a763a3-05.webp)

## Run locally

From the repository root, run the following command with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the homepage](http://127.0.0.1:8000/) or [the project catalogue](http://127.0.0.1:8000/projects.html). No build step is required.

## Project files

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | Homepage, company profile and enquiry form |
| [projects.html](projects.html) | Project catalogue |
| [style.css](style.css) | Layout, typography and responsive styles |
| [script.js](script.js) | Language switching, filters, dialogs and enquiries |
| [images/](images/) | Project images and brand logo |

The default enquiry flow prepares a draft in the visitor’s email app. The visitor reviews and sends it.
