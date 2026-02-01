const customSelect = document.querySelector('.custom-select');
const selectBtn = document.querySelector('.select-button');
const selectOptions = document.querySelector('.select-option');
const options = document.querySelectorAll('.option');
const selectedValue = selectBtn.querySelector('span');

let currentIndex = -1;

const toggleDropdown = () => {
	const isOpen = customSelect.classList.toggle('is-open');
	selectBtn.setAttribute('aria-expanded', isOpen);
	if (isOpen) {
		currentIndex = Array.from(options).findIndex((opt) =>
			opt.classList.contains('is-selected'),
		);
		if (currentIndex === -1) currentIndex = 0;
		options[currentIndex].focus();
	}
};

const selectItem = (index) => {
	options.forEach((opt) => opt.classList.remove('is-selected'));
	options[index].classList.add('is-selected');
	selectedValue.textContent =
		options[index].querySelector('.option-text').textContent;
	customSelect.classList.remove('is-open');
	selectBtn.setAttribute('aria-expanded', 'false');
	selectBtn.focus();
};

selectBtn.addEventListener('click', toggleDropdown);

options.forEach((option, index) => {
	option.setAttribute('tabindex', '0');
	option.addEventListener('click', () => selectItem(index));
});

customSelect.addEventListener('keydown', (e) => {
	if (!customSelect.classList.contains('is-open')) {
		if (e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			toggleDropdown();
		}
		return;
	}

	if (e.key === 'ArrowDown') {
		e.preventDefault();
		currentIndex = (currentIndex + 1) % options.length;
		options[currentIndex].focus();
	} else if (e.key === 'ArrowUp') {
		e.preventDefault();
		currentIndex = (currentIndex - 1 + options.length) % options.length;
		options[currentIndex].focus();
	} else if (e.key === 'Enter') {
		e.preventDefault();
		selectItem(currentIndex);
	} else if (e.key === 'Escape') {
		customSelect.classList.remove('is-open');
		selectBtn.setAttribute('aria-expanded', 'false');
		selectBtn.focus();
	}
});

document.addEventListener('click', (e) => {
	if (!customSelect.contains(e.target)) {
		customSelect.classList.remove('is-open');
		selectBtn.setAttribute('aria-expanded', 'false');
	}
});
