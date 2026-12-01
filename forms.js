const main = document.body.firstElementChild;
const container = main.lastElementChild;
const form = container.lastElementChild;
const info = form.firstElementChild;
const labels = document.querySelectorAll('label');
const inputs = document.querySelectorAll('input');
const span = document.querySelector('label span');
const links = document.querySelectorAll("a");
const buttons = document.querySelectorAll("button");

main?.classList.add("dark:text-gray-200");
container?.classList.add("dark:bg-gray-900");
form?.classList.add("dark:bg-gray-800");
info?.classList.add("dark:text-gray-200");
span?.classList.add("dark:text-gray-200");

labels.forEach((element) => {
    element.classList.add("dark:text-gray-200");
});
buttons.forEach((element) => {
    element.classList.add("dark:bg-gray-900");
});
links.forEach((element) => {
    element.classList.add("dark:text-gray-200");
});
inputs.forEach((element) => {
    element.classList.add("dark:bg-gray-900", "dark:border-gray-600");
});
