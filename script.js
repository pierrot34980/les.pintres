/* Contenu du fichier script.js */
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const photoItems = document.querySelectorAll('.photo-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Gérer les classes actives des boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // 2. Filtrer les photos
            photoItems.forEach(item => {
                // Vérifie si la photo correspond au filtre sélectionné ou si le filtre est 'all'
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'flex'; // Afficher
                } else {
                    item.style.display = 'none'; // Masquer
                }
            });
        });
    });
});
<!-- "2. Ajoutez le Lien dans le Fichier HTML
Vous devez dire à votre page index.html où trouver le fichier script.js. Le meilleur endroit pour cela est juste avant la balise fermante </body>.

C'est une bonne pratique car cela assure que tout le contenu HTML (comme les photos et les boutons) est chargé avant que le script ne tente d'interagir avec eux.

Dans votre fichier index.html, ajoutez la ligne suivante tout en bas :

HTML "-->

    </main>

    <footer>
        <p>&copy; 2025 Quesaqu'elles Pîntres. Tous droits réservés.</p>
    </footer>

    <script src="script.js"></script> 

</body>
</html>