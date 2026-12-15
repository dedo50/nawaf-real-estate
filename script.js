(() => {

  'use strict';



  const $ = s => document.querySelector(s);

  const $$ = s => [...document.querySelectorAll(s)];



  let lang = 'ar';

  let directDelivery = false;

  let activeProject = null;

  let sending = false;



  try {

    lang = localStorage.getItem('nawaf-language') === 'en' ? 'en' : 'ar';

  } catch {}



  const t = (ar, en) => lang === 'ar' ? ar : en;



  $$('[data-en]').forEach(el => {

    el.dataset.ar = el.innerHTML;

  });



  /* =========================================================

     المشاريع السكنية

     عدّل مسارات الصور فقط حسب أسماء صورك

  ========================================================= */



  const projects = [



    /* ==========================

       مشروع 1

    ========================== */

    {

      name: ['مشروع 1', 'Project 1'],

      category: ['سكني', 'Residential'],



      // صور مشروع 1

      images: [
        'images/df48aad8-7adc-489a-a622-577533a763a3-02.webp',
        'images/df48aad8-7adc-489a-a622-577533a763a3-03.webp',
      ],



      description: [

        'مشروع سكني ضمن محفظة نواف بن ملافخ العقارية. أضف هنا وصف المشروع وموقعه وتفاصيله عند توفرها.',

        'A residential project within the Nawaf Bin Mulafikh Real Estate portfolio. Add the project description, location and details here when available.'

      ],



      features: [

        ['جودة التنفيذ', 'Quality execution'],

        ['تصميم مدروس', 'Considered design'],

        ['اهتمام بالتفاصيل', 'Attention to detail']

      ]

    },





    /* ==========================

       مشروع 2

    ========================== */

    {

      name: ['مشروع 2', 'Project 2'],

      category: ['سكني', 'Residential'],



      // صور مشروع 2

      images: [
        'images/df48aad8-7adc-489a-a622-577533a763a3-04.webp',
      ],



      description: [

        'مشروع سكني ضمن محفظة نواف بن ملافخ العقارية. أضف هنا وصف المشروع وموقعه وتفاصيله عند توفرها.',

        'A residential project within the Nawaf Bin Mulafikh Real Estate portfolio. Add the project description, location and details here when available.'

      ],



      features: [

        ['جودة التنفيذ', 'Quality execution'],

        ['تصميم مدروس', 'Considered design'],

        ['اهتمام بالتفاصيل', 'Attention to detail']

      ]

    },





    /* ==========================

       مشروع 3

    ========================== */

    {

      name: ['مشروع 3', 'Project 3'],

      category: ['سكني', 'Residential'],



      // صور مشروع 3

      images: [
        'images/df48aad8-7adc-489a-a622-577533a763a3-05.webp',
        'images/df48aad8-7adc-489a-a622-577533a763a3-06.webp',
      ],



      description: [

        'مشروع سكني ضمن محفظة نواف بن ملافخ العقارية. أضف هنا وصف المشروع وموقعه وتفاصيله عند توفرها.',

        'A residential project within the Nawaf Bin Mulafikh Real Estate portfolio. Add the project description, location and details here when available.'

      ],



      features: [

        ['جودة التنفيذ', 'Quality execution'],

        ['تصميم مدروس', 'Considered design'],

        ['اهتمام بالتفاصيل', 'Attention to detail']

      ]

    }



  ];

  /* =========================================================
     قائمة المشاريع في صفحة "استكشف المزيد"
     23 مشروعاً إجمالاً: 3 موجودة في الصفحة الرئيسية + 20 هنا
     الصور مجمعة بحسب العقار دون تكرار أي صورة في مشروعين.
     ========================================================= */
  const remainingProjectImages = [
    ['images/df48aad8-7adc-489a-a622-577533a763a3-07.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-08.webp', 'images/df48aad8-7adc-489a-a622-577533a763a3-09.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-10.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-11.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-12.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-13.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-14.webp', 'images/df48aad8-7adc-489a-a622-577533a763a3-18.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-15.webp', 'images/df48aad8-7adc-489a-a622-577533a763a3-16.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-17.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-19.webp', 'images/df48aad8-7adc-489a-a622-577533a763a3-29.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-20.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-21.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-22.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-23.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-24.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-25.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-26.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-27.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-28.webp'],
    ['images/df48aad8-7adc-489a-a622-577533a763a3-30.webp'],
  ];

  remainingProjectImages.forEach((images, i) => {
    const number = i + 4;
    projects.push({
      name: [`مشروع ${number}`, `Project ${number}`],
      category: ['سكني', 'Residential'],
      images,
      description: [
        'مشروع سكني ضمن محفظة نواف بن ملافخ العقارية. أضف هنا وصف المشروع وموقعه وتفاصيله عند توفرها.',
        'A residential project within the Nawaf Bin Mulafikh Real Estate portfolio. Add the project description, location and details here when available.'
      ],
      features: [
        ['جودة التنفيذ', 'Quality execution'],
        ['تصميم مدروس', 'Considered design'],
        ['اهتمام بالتفاصيل', 'Attention to detail']
      ]
    });
  });

  // تُضاف البطاقات إلى صفحة جميع المشاريع فقط دون المساس ببطاقات الرئيسية.
  if (document.body.id === 'projects-page') {
    const cardsContainer = $('.cards');
    if (cardsContainer) {
      for (let index = 3; index < projects.length; index++) {
        const p = projects[index];
        const number = index + 1;
        const card = document.createElement('article');
        card.className = 'card';
        card.dataset.category = 'residential';
        card.innerHTML = `
          <button aria-label="عرض التفاصيل / View details" class="card-image" data-project="${index}">
            <img alt="مشروع سكني ${number}" data-image-slot="project-${number}-cover" loading="lazy" src="${p.images[0]}">
          </button>
          <div class="card-body">
            <small data-en="RESIDENTIAL PROJECT">مشروع سكني</small>
            <h3 data-en="Project ${number}">مشروع ${number}</h3>
            <div class="card-foot">
              <span data-en="A considered perspective">رؤية مدروسة للمكان</span>
              <button aria-label="عرض التفاصيل / View details" class="card-more" data-project="${index}">↖</button>
            </div>
          </div>`;
        // نص العربية الافتراضي يُحفَظ مثل بقية عناصر الصفحة.
        card.querySelectorAll('[data-en]').forEach(el => {
          el.dataset.ar = el.innerHTML;
        });
        cardsContainer.appendChild(card);
      }
    }
  }






  /* =========================================================

     معرض الصور

  ========================================================= */



  let projectSlideIndex = 0;

  let projectTouchStartX = 0;





  /* =========================================================

     نموذج التواصل

  ========================================================= */



  function modeCopy() {

    const submit = $('#submit');

    const contactMode = $('#contact-mode');



    if (submit) {

      submit.textContent = directDelivery

        ? t('أرسل الاستفسار ↖', 'Send enquiry ↗')

        : t('جهّز رسالة البريد ↖', 'Prepare email ↗');

    }



    if (contactMode) {

      contactMode.textContent = directDelivery

        ? t(

            'سيُرسل استفسارك مباشرة إلى بريد الشركة.',

            'Your enquiry will be delivered directly to our inbox.'

          )

        : t(

            'سيفتح استفسارك في تطبيق البريد، جاهزًا للإرسال من طرفك.',

            'Your enquiry will open in your email app, ready for you to send.'

          );

    }

  }





  /* =========================================================

     اللغة العربية / الإنجليزية

  ========================================================= */



  function applyLanguage() {

    document.documentElement.lang = lang;

    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';



    $$('[data-en]').forEach(el => {

      el.innerHTML = lang === 'ar' ? el.dataset.ar : el.dataset.en;

    });



    const langButton = $('#lang');



    if (langButton) {

      langButton.textContent = t('EN', 'العربية');



      langButton.setAttribute(

        'aria-label',

        t('Switch to English', 'التبديل إلى العربية')

      );

    }



    document.title = t(

      'نواف بن ملافخ العقارية | التطوير العقاري',

      'Nawaf Bin Mulafikh Real Estate | Real Estate Development'

    );



    modeCopy();



    if (activeProject !== null) {

      renderProject(activeProject);

    }

  }





  const langButton = $('#lang');



  if (langButton) {

    langButton.addEventListener('click', () => {



      lang = lang === 'ar' ? 'en' : 'ar';



      try {

        localStorage.setItem('nawaf-language', lang);

      } catch {}



      applyLanguage();

    });

  }





  /* =========================================================

     القائمة في الجوال

  ========================================================= */



  function closeMenu() {

    const navigation = $('#navigation');

    const menu = $('#menu');



    if (!navigation || !menu) return;



    navigation.classList.remove('open');



    menu.setAttribute('aria-expanded', 'false');

    menu.textContent = '☰';

  }





  const menu = $('#menu');



  if (menu) {

    menu.onclick = () => {



      const navigation = $('#navigation');



      if (!navigation) return;



      const open = navigation.classList.toggle('open');



      menu.setAttribute('aria-expanded', String(open));

      menu.textContent = open ? '×' : '☰';

    };

  }





  $$('#navigation a').forEach(el => {

    el.addEventListener('click', closeMenu);

  });





  document.addEventListener('keydown', e => {



    if (e.key === 'Escape') {

      closeMenu();



      const projectDialog = $('#project-dialog');



      if (projectDialog?.open) {

        projectDialog.close();

      }



      const privacyDialog = $('#privacy-dialog');



      if (privacyDialog?.open) {

        privacyDialog.close();

      }

    }



  });





  /* =========================================================

     تصفية المشاريع

     الكل / سكني / تجاري

  ========================================================= */



  $$('[data-filter]').forEach(button => {



    button.onclick = () => {



      const filter = button.dataset.filter;



      $$('[data-filter]').forEach(b => {



        const active = b === button;



        b.classList.toggle('active', active);

        b.setAttribute('aria-pressed', String(active));



      });





      let visible = 0;



      $$('.card').forEach(card => {



        const show =

          filter === 'all' ||

          filter === card.dataset.category;



        card.hidden = !show;



        if (show) {

          visible++;

        }



      });





      const empty = $('#projects-empty');



      if (empty) {

        empty.hidden = visible !== 0;

      }



    };



  });





  /* =========================================================

     فتح المشروع وعرض الصور

  ========================================================= */



  function renderProject(index) {



    const p = projects[index];



    if (!p) return;



    const n = lang === 'ar' ? 0 : 1;



    projectSlideIndex = 0;



    const projectDetail = $('#project-detail');



    if (!projectDetail) return;





    projectDetail.innerHTML = `



      <div

        class="project-gallery"

        aria-label="${t('صور المشروع', 'Project gallery')}"

      >



        <div class="project-track">



          ${p.images.map((img, i) => `



            <div class="project-slide ${i === 0 ? 'active' : ''}">



              <img

                src="${img}"

                data-image-slot="project-${index + 1}-${i + 1}"

                alt="${p.name[n]} - ${t('صورة', 'Image')} ${i + 1}"

                loading="${i === 0 ? 'eager' : 'lazy'}"

              >



            </div>



          `).join('')}



        </div>





        <button

          class="gallery-arrow gallery-prev"

          type="button"

          aria-label="${t('الصورة السابقة', 'Previous image')}"

        >

          ‹

        </button>





        <button

          class="gallery-arrow gallery-next"

          type="button"

          aria-label="${t('الصورة التالية', 'Next image')}"

        >

          ›

        </button>





        <div class="gallery-footer">



          <span class="gallery-counter">

            1 / ${p.images.length}

          </span>





          <div class="gallery-dots">



            ${p.images.map((_, i) => `



              <button

                type="button"

                class="${i === 0 ? 'active' : ''}"

                data-gallery-slide="${i}"

                aria-label="${t('عرض الصورة', 'Show image')} ${i + 1}"

              ></button>



            `).join('')}



          </div>



        </div>



      </div>





      <div class="dialog-copy">



        <span class="eyebrow">

          ${p.category[n]}

        </span>



        <h2 id="project-title">

          ${p.name[n]}

        </h2>



        <p>

          ${p.description[n]}

        </p>





        <ul>



          ${p.features.map(feature => `

            <li>

              ${feature[n]}

            </li>

          `).join('')}



        </ul>





        <button

          class="button"

          id="project-enquiry"

        >

          ${t(

            'استفسر عن المشروع ↖',

            'Enquire about this project ↗'

          )}

        </button>



      </div>



    `;





    const gallery = $('.project-gallery');





    /* =====================================================

       تغيير صورة المشروع

    ===================================================== */



    const showProjectSlide = i => {



      projectSlideIndex =

        (i + p.images.length) %

        p.images.length;





      $$('.project-slide').forEach((slide, j) => {



        slide.classList.toggle(

          'active',

          j === projectSlideIndex

        );



      });





      $$('.gallery-dots button').forEach((dot, j) => {



        dot.classList.toggle(

          'active',

          j === projectSlideIndex

        );



      });





      const counter = $('.gallery-counter');



      if (counter) {

        counter.textContent =

          `${projectSlideIndex + 1} / ${p.images.length}`;

      }



    };





    /* السابق */



    const prevButton = $('.gallery-prev');



    if (prevButton) {

      prevButton.onclick = () => {

        showProjectSlide(projectSlideIndex - 1);

      };

    }





    /* التالي */



    const nextButton = $('.gallery-next');



    if (nextButton) {

      nextButton.onclick = () => {

        showProjectSlide(projectSlideIndex + 1);

      };

    }





    /* نقاط الصور */



    $$('.gallery-dots button').forEach(dot => {



      dot.onclick = () => {



        showProjectSlide(

          Number(dot.dataset.gallerySlide)

        );



      };



    });





    /* =====================================================

       Swipe بالجوال

    ===================================================== */



    if (gallery) {



      gallery.addEventListener(

        'touchstart',

        e => {



          projectTouchStartX =

            e.changedTouches[0].clientX;



        },

        {

          passive: true

        }

      );





      gallery.addEventListener(

        'touchend',

        e => {



          const dx =

            e.changedTouches[0].clientX -

            projectTouchStartX;





          if (Math.abs(dx) < 45) {

            return;

          }





          if (dx < 0) {



            showProjectSlide(

              projectSlideIndex + 1

            );



          } else {



            showProjectSlide(

              projectSlideIndex - 1

            );



          }



        },

        {

          passive: true

        }

      );



    }





    /* =====================================================

       استفسار عن المشروع

    ===================================================== */



    const enquiryButton =

      $('#project-enquiry');





    if (enquiryButton) {



      enquiryButton.onclick = () => {



        const dialog =

          $('#project-dialog');



        if (dialog) {

          dialog.close();

        }





        const interest =

          $('#interest');



        if (interest) {

          interest.value = 'viewing';

        }





        const message =

          $('#message');



        if (message) {



          message.value = t(

            `أرغب في الاستفسار عن ${p.name[0]}.`,

            `I would like to enquire about ${p.name[1]}.`

          );



        }





        const contact =

          $('#contact');



        if (contact) {



          contact.scrollIntoView({

            behavior:

              matchMedia(

                '(prefers-reduced-motion: reduce)'

              ).matches

                ? 'auto'

                : 'smooth'

          });



        }





        const nameInput =

          $('#contact-form input[name="name"]');



        if (nameInput) {



          setTimeout(() => {



            nameInput.focus({

              preventScroll: true

            });



          }, 400);



        }



      };



    }



  }





  /* =========================================================

     أزرار فتح المشروع

  ========================================================= */



  $$('[data-project]').forEach(button => {



    button.onclick = () => {



      activeProject =

        Number(button.dataset.project);



      renderProject(activeProject);





      const dialog =

        $('#project-dialog');



      if (dialog) {

        dialog.showModal();

      }



    };



  });





  const projectDialog =

    $('#project-dialog');





  if (projectDialog) {



    projectDialog.addEventListener(

      'close',

      () => {

        activeProject = null;

      }

    );



  }





  /* =========================================================

     سياسة الخصوصية

  ========================================================= */



  const privacyOpen =

    $('#privacy-open');





  if (privacyOpen) {



    privacyOpen.onclick = () => {



      const privacyDialog =

        $('#privacy-dialog');



      if (privacyDialog) {

        privacyDialog.showModal();

      }



    };



  }





  /* =========================================================

     إغلاق النوافذ

  ========================================================= */



  $$('dialog').forEach(dialog => {



    const closeButton =

      dialog.querySelector('.dialog-close');





    if (closeButton) {



      closeButton.onclick = () => {

        dialog.close();

      };



    }





    dialog.addEventListener(

      'click',

      e => {



        if (e.target !== dialog) {

          return;

        }





        const rect =

          dialog.getBoundingClientRect();





        const outside =

          e.clientX < rect.left ||

          e.clientX > rect.right ||

          e.clientY < rect.top ||

          e.clientY > rect.bottom;





        if (outside) {

          dialog.close();

        }



      }

    );



  });





  /* =========================================================

     تجهيز رسالة البريد

  ========================================================= */



  function prepareEmail(data) {



    const interestSelect =

      $('#interest');





    const interest =

      interestSelect

        ? interestSelect.selectedOptions[0].textContent

        : '';





    const body = t(



      `الاسم: ${data.name}

البريد: ${data.email}

الجوال: ${data.phone || '—'}

الاستفسار: ${interest}



${data.message}`,



      `Name: ${data.name}

Email: ${data.email}

Phone: ${data.phone || '—'}

Enquiry: ${interest}



${data.message}`



    );





    const url =

      'mailto:namulafikh@gmail.com?subject=' +

      encodeURIComponent(

        t(

          'استفسار | شركة نواف بن ملافخ',

          'Enquiry | Nawaf Bin Mulafikh Company'

        )

      ) +

      '&body=' +

      encodeURIComponent(body);





    const link =

      $('#email-fallback');





    if (link) {



      link.href = url;

      link.hidden = false;



    }





    const status =

      $('#form-status');





    if (status) {



      status.textContent = t(

        'تم تجهيز الرسالة. أرسلها من تطبيق بريدك لإتمام التواصل. إذا لم يفتح التطبيق، اضغط «فتح الرسالة المجهزة» أو راسلنا على البريد أعلاه.',

        'Your message is ready. Send it from your email app to complete your enquiry. If the app did not open, use the prepared-email link or email us at the address above.'

      );



    }





    window.location.href = url;

  }





  /* =========================================================

     إرسال نموذج التواصل

  ========================================================= */



  const contactForm =

    $('#contact-form');





  if (contactForm) {



    contactForm.onsubmit = async e => {



      e.preventDefault();





      if (

        sending ||

        !e.target.reportValidity()

      ) {

        return;

      }





      const data =

        Object.fromEntries(

          new FormData(e.target)

        );





      /* حماية من الروبوتات */



      if (data.website) {

        return;

      }





      if (!directDelivery) {



        prepareEmail(data);



        return;

      }





      sending = true;





      const submit =

        $('#submit');





      if (submit) {

        submit.disabled = true;

      }





      const status =

        $('#form-status');





      if (status) {

        status.textContent =

          t(

            'جارٍ الإرسال…',

            'Sending…'

          );

      }





      const fallback =

        $('#email-fallback');





      if (fallback) {

        fallback.hidden = true;

      }





      try {



        const response =

          await fetch('/api/contact', {



            method: 'POST',



            headers: {

              'Content-Type':

                'application/json'

            },



            body:

              JSON.stringify(data),



            signal:

              AbortSignal.timeout(20000)



          });





        const result =

          await response.json();





        if (

          result.code ===

          'not_configured'

        ) {



          directDelivery = false;



          modeCopy();





          if (status) {



            status.textContent = t(

              'الإرسال المباشر غير متاح الآن. اضغط تجهيز الرسالة لفتحها في تطبيق البريد.',

              'Direct delivery is unavailable. Select Prepare email to open your message in your email app.'

            );



          }



          return;



        }





        if (

          !response.ok ||

          result.code !== 'sent'

        ) {



          throw new Error(

            'delivery'

          );



        }





        if (status) {



          status.textContent = t(

            'تم إرسال استفسارك إلى بريد الشركة. شكرًا لتواصلك.',

            'Your enquiry has been sent to our inbox. Thank you.'

          );



        }





        e.target.reset();



      }



      catch {



        if (status) {



          status.textContent = t(

            'تعذر تأكيد الإرسال. يمكنك التواصل معنا مباشرة عبر namulafikh@gmail.com.',

            'Delivery could not be confirmed. Please email namulafikh@gmail.com directly.'

          );



        }



      }



      finally {



        sending = false;



        if (submit) {

          submit.disabled = false;

        }



      }



    };



  }





  /* =========================================================

     صفحة الهبوط

     صورة الخلفية موجودة في index.html:

     images/background.jpg

     لا يوجد Slider في صفحة الهبوط.

  ========================================================= */





  /* =========================================================

     Header

  ========================================================= */



  const updateHeader = () => {



    const header =

      $('#header');



    if (!header) return;



    header.classList.toggle(

      'scrolled',

      scrollY > 60

    );



  };





  window.addEventListener(

    'scroll',

    updateHeader,

    {

      passive: true

    }

  );





  updateHeader();





  /* =========================================================

     تشغيل اللغة عند فتح الموقع

  ========================================================= */



  applyLanguage();





  /* =========================================================

     التحقق من الإرسال المباشر

  ========================================================= */



  if (

    location.protocol !== 'file:'

  ) {



    fetch('/api/contact', {



      headers: {

        Accept:

          'application/json'

      },



      signal:

        AbortSignal.timeout(5000)



    })



      .then(response => {



        if (!response.ok) {

          return null;

        }



        return response.json();



      })



      .then(config => {



        directDelivery =

          config?.available === true;



        modeCopy();



      })



      .catch(() => {});



  }



})();