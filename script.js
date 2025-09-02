document.addEventListener('DOMContentLoaded', () => {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    const page3 = document.getElementById('page3');
    const confirmationPage = document.getElementById('confirmation');

    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const learnYesBtn = document.getElementById('learnYesBtn');
    const learnNoBtn = document.getElementById('learnNoBtn');

    const comingInput = document.getElementById('coming');
    const learningInput = document.getElementById('learning');

    const detailsForm = document.getElementById('detailsForm');
    const howLongInput = document.getElementById('howLong');
    const forHowLongInput = document.getElementById('forHowLong');

    function navigateTo(targetPage) {
        document.querySelectorAll('.form-page').forEach(page => {
            page.classList.remove('active');
        });
        targetPage.classList.add('active');
    }

    yesBtn.addEventListener('click', () => {
        comingInput.value = 'Yes';
        navigateTo(page2);
    });

    noBtn.addEventListener('click', () => {
        comingInput.value = 'No';
        learningInput.value = 'N/A';
        // Submitting directly if not coming
        submitForm();
    });

    learnYesBtn.addEventListener('click', () => {
        learningInput.value = 'Yes';
        navigateTo(page3);
    });

    learnNoBtn.addEventListener('click', () => {
        learningInput.value = 'No';
        // Submitting if not learning
        submitForm();
    });

    // Handle Formspree submission
    detailsForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Additional client-side validation for negative numbers
        if (howLongInput.value < 0 || forHowLongInput.value < 0) {
            alert('Please enter a positive number for the time fields.');
            return; // Stop the form submission
        }

        const form = event.target;
        const data = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                navigateTo(confirmationPage);
            } else {
                alert('Oops! There was a problem submitting your form.');
            }
        } catch (error) {
            alert('Oops! There was a network error.');
        }
    });

    // Helper function to submit form for "No" answers
    async function submitForm() {
        const formData = new FormData();
        formData.append('is_coming', comingInput.value);
        formData.append('wants_to_learn', learningInput.value);
        
        try {
            const response = await fetch(detailsForm.action, {
                method: detailsForm.method,
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                navigateTo(confirmationPage);
            } else {
                alert('Oops! There was a problem submitting your form.');
            }
        } catch (error) {
            alert('Oops! There was a network error.');
        }
    }
});