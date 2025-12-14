document.addEventListener('DOMContentLoaded', () => {
    const smileButton = document.getElementById('smileButton');
    const smileMessage = document.getElementById('smileMessage');

    smileButton.addEventListener('click', () => {
        // 1. Show the hidden message with transition
        smileMessage.classList.add('show');

        // 2. Simple visual feedback on the button
        smileButton.textContent = 'Thank You! ❤️';
        smileButton.disabled = true;

        // 3. Reset the button and message after 3 seconds
        setTimeout(() => {
            smileButton.textContent = 'Smile 😊';
            smileButton.disabled = false;
            smileMessage.classList.remove('show');
        }, 3000);
    });
});
