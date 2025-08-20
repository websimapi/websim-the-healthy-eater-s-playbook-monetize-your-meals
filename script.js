document.addEventListener('DOMContentLoaded', () => {
    // Accordion functionality
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            header.classList.toggle('active');

            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                content.style.padding = '0 1rem';
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
                content.style.padding = '1rem';
            }
        });
    });

    // AI Idea Generator functionality
    const form = document.getElementById('idea-form');
    const nicheSelect = document.getElementById('niche-select');
    const mealInput = document.getElementById('meal-input');
    const generateBtn = document.getElementById('generate-btn');
    const resultContainer = document.getElementById('ai-result');
    const loadingSpinner = document.getElementById('loading-spinner');
    const resultContent = document.getElementById('result-content');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const niche = nicheSelect.value;
        const meal = mealInput.value.trim();

        if (!meal) {
            alert('Please enter a meal or food.');
            return;
        }

        // Show loading state
        generateBtn.disabled = true;
        generateBtn.textContent = 'Generating...';
        resultContainer.classList.remove('hidden');
        loadingSpinner.style.display = 'block';
        resultContent.innerHTML = '';

        try {
            const completion = await websim.chat.completions.create({
                messages: [
                    {
                        role: 'system',
                        content: `You are a creative strategist for healthy food content creators. Generate a video idea based on the user's chosen niche and meal. The idea should include a catchy video title, a short video description, and 3-5 specific, actionable talking points that align with the niche. Respond directly with JSON, following this schema: { "title": "string", "description": "string", "talking_points": ["string", "string", "string"] }. Do not include any other text.`,
                    },
                    {
                        role: 'user',
                        content: `Niche: ${niche}. Meal: ${meal}.`,
                    },
                ],
                json: true,
            });

            const result = JSON.parse(completion.content);

            // Populate and show the result
            let talkingPointsHtml = result.talking_points.map(point => `<li>${point}</li>`).join('');
            
            resultContent.innerHTML = `
                <h4>Video Title:</h4>
                <p>"${result.title}"</p>
                <h4>Description:</h4>
                <p>${result.description}</p>
                <h4>Talking Points:</h4>
                <ul>${talkingPointsHtml}</ul>
            `;

        } catch (error) {
            console.error('Error fetching AI completion:', error);
            resultContent.innerHTML = `<p style="color: red;">Sorry, something went wrong. Please try again.</p>`;
        } finally {
            // Hide loading state
            loadingSpinner.style.display = 'none';
            generateBtn.disabled = false;
            generateBtn.textContent = 'Generate Idea';
        }
    });
});

