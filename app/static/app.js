async function generateQuestions() {

    const jobTitle = document.getElementById("jobTitle").value;
    const loading = document.getElementById("loading");
    const results = document.getElementById("results");
    const btn = document.querySelector("button");

    if (!jobTitle) {
        alert("Please enter a job title");
        return;
    }

    loading.innerText = "Generating questions...";
    results.innerHTML = "";
    btn.disabled = true;

    try {

        const response = await fetch("/generate-questions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                job_title: jobTitle
            })
        });

        if (!response.ok) {
            let errorMessage = `${response.status} ${response.statusText}`;

            try {
                const errorData = await response.json();
                errorMessage = errorData.detail || errorMessage;
            } catch {
                // ignore invalid JSON from the server
            }

            if (response.status >= 500) {
                errorMessage = "<b>The interview service is temporarily unavailable. Please try again in a few moments.</b>";
            }

            results.innerHTML = `
                <div class="error-card">
                    <h3>Error</h3>
                    <p class="error">${errorMessage}</p>
                </div>
            `;
            return;
        }

        const data = await response.json();
        const rawText = data.questions.trim();
        const lines = rawText.split(/\r?\n/).filter(line => line.trim());
        const questionsList = lines
            .map(line => {
                const cleaned = line.replace(/^\s*\d+[\.)]?\s*/, "").trim();
                return `<li>${cleaned}</li>`;
            })
            .join("");

        if (questionsList) {
            results.innerHTML = `
                <div class="result-card">
                    <h3>Generated Questions</h3>
                    <ol class="question-list">${questionsList}</ol>
                </div>
            `;
        } else {
            results.innerHTML = `
                <div class="result-card">
                    <h3>Generated Questions</h3>
                    <pre>${rawText}</pre>
                </div>
            `;
        }

    } catch (error) {

        results.innerHTML = `
            <div class="error-card">
                <h3>Error</h3>
                <p class="error">Something went wrong. ${error.message}</p>
            </div>
        `;

    } finally {
        loading.innerText = "";
        btn.disabled = false;
    }
}