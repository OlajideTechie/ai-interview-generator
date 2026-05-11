async function generateQuestions() {

    const jobTitle = document.getElementById("jobTitle").value;
    const loading = document.getElementById("loading");
    const results = document.getElementById("results");

    if (!jobTitle) {
        alert("Please enter a job title");
        return;
    }

    loading.innerText = "Generating questions...";
    results.innerHTML = "";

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

        const data = await response.json();

        results.innerHTML = `
            <h3>Generated Questions</h3>
            <pre>${data.questions}</pre>
        `;

    } catch (error) {

        results.innerHTML = `
            <p>Something went wrong.</p>
        `;

    }

    loading.innerText = "";
}