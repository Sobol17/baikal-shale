document.addEventListener('DOMContentLoaded', () => {
	// Mobile nav toggle (BEM-friendly state class)
	const burger = document.getElementById('burger')
	const nav = document.getElementById('site-nav')
	if (!burger || !nav) return
	burger.addEventListener('click', () => {
		const open = nav.classList.toggle('nav--open')
		burger.setAttribute('aria-expanded', String(open))
	})

	//Gallery tabs
	const galleryTabs = document.querySelectorAll('.gallery__tab')
	const galleryContents = document.querySelectorAll('.gallery__content')

	// Добавляем обработчики событий для всех табов
	galleryTabs.forEach(tab => {
		tab.addEventListener('click', () => {
			// Убираем активный класс у всех табов
			galleryTabs.forEach(t => t.classList.remove('gallery__tab--active'))

			// Добавляем активный класс текущему табу
			tab.classList.add('gallery__tab--active')

			// Убираем активный класс у всех контентов
			galleryContents.forEach(c =>
				c.classList.remove('gallery__content--active')
			)

			// Находим соответствующий контент по data-tab
			const tabValue = tab.dataset.tab

			galleryContents.forEach(content => {
				if (content.dataset.tab === tabValue) {
					content.classList.add('gallery__content--active')
				}
			})
		})
	})

	// Gallery (Swiper)
	const gallerySwipers = document.querySelectorAll('.gallerySwiper')

	gallerySwipers.forEach((swiper, index) => {
		new Swiper(swiper, {
			slidesPerView: 3,
			spaceBetween: 30,
			navigation: {
				nextEl: document.querySelector(`.gn-${index + 1}`),
				prevEl: document.querySelector(`.gp-${index + 1}`),
			},
		})
	})

	// Reviews (Swiper)
	new Swiper('.reviewsSwiper', {
		slidesPerView: 1,
		spaceBetween: 24,
		navigation: {
			nextEl: '.reviews__btn--next',
			prevEl: '.reviews__btn--prev',
		},
		breakpoints: {
			640: { slidesPerView: 2 },
			1024: { slidesPerView: 3 },
		},
	})

	// FAQ Accordion (semantic, accessible)

	// Получаем все кнопки аккордеона
	const accordionButtons = document.querySelectorAll('.accordion__button')

	// Добавляем обработчики событий для каждой кнопки
	accordionButtons.forEach(button => {
		button.addEventListener('click', function () {
			// Получаем родительский элемент (item аккордеона)
			const accordionItem = this.closest('.accordion__item')

			// Получаем панель контента
			const panel = this.nextElementSibling

			// Проверяем, открыт ли текущий элемент
			const isExpanded = accordionItem.getAttribute('aria-expanded') === 'true'

			if (isExpanded) {
				// Закрываем текущую панель
				accordionItem.setAttribute('aria-expanded', 'false')
				this.setAttribute('aria-expanded', 'false')
				panel.setAttribute('hidden', '')
				panel.style.maxHeight = '0'
			} else {
				// Открываем текущую панель
				accordionItem.setAttribute('aria-expanded', 'true')
				this.setAttribute('aria-expanded', 'true')
				panel.removeAttribute('hidden')
				panel.style.maxHeight = panel.scrollHeight + 'px'
			}
		})
	})

	// Footer year
	document.getElementById('year').textContent = new Date().getFullYear()
})
