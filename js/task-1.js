const mainList = document.querySelector('#categories');
const categItem = mainList.querySelectorAll('li.item');
console.log('Number of categories:', categItem.length);

categItem.forEach(item => {
  const title = item.querySelector('h2').textContent;
  const inUlList = item.querySelector('ul');
  const numberLi = inUlList.querySelectorAll('li').length;
  console.log('Category:', title);
  console.log('Elements:', numberLi);
});
