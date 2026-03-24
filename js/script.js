function toggleAccordion(button) {
  const accordionItem = button.parentElement;
  const isActive = accordionItem.classList.contains('active');
  
  // Close all accordion items
  document.querySelectorAll('.accordion-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Toggle clicked item
  if (!isActive) {
    accordionItem.classList.add('active');
  }
}
