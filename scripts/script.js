const links = document.querySelectorAll('.discover__link');
const cards = document.querySelectorAll('.discover__cards');

links.forEach(link => {
    link.addEventListener('click', () =>{
        link.classList.add('active');
        links.forEach((link) =>{
            link.classList.remove('active')
        });
        const cardFor = button.dataset.for;
        cards.forEach((card) =>{
            card.classList.remove('active');
        });
        cards.forEach(card => {
            const tab = card.dataset.tab;
            if(tab === cardFor) {
                card.classList.add('active');
            }
        });
        link.classList.add('active');
    });
});

