 function showPage(pageId) {
           
            const sections = document.querySelectorAll('.page-section');
            sections.forEach(section => {
                section.classList.remove('active');
            });

           
            document.getElementById(pageId).classList.add('active');
            
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

