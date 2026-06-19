const techTerms = {
    "api": {
        title: "API (Application Programming Interface)",
        explanation: "An API is like a waiter in a restaurant. You tell the waiter your order, the waiter tells the kitchen, then brings back your food. The API takes your request to another system and brings back the response.",
        code: `// Example: Fetching data from an API
fetch('https://api.example.com/data')
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('Error:', error));`
    },
    "database": {
        title: "Database",
        explanation: "A database is like a huge digital filing cabinet. It stores, organizes, and lets you quickly find information when needed.",
        code: `// Example: SQL Query
SELECT * FROM users 
WHERE age > 18 
ORDER BY name;`
    },
    "git": {
        title: "Git",
        explanation: "Git is like 'Track Changes' for your code. It saves every version so you can go back in time if something breaks.",
        code: `# Common Git Commands
git add.
git commit -m "Save my work"
git push origin main`
    },
    "deploy": {
        title: "Deploy",
        explanation: "Deploy means taking your website from your laptop and putting it on the internet so everyone can see it. Like moving from rehearsal to the live stage.",
        code: `# Deploy to GitHub Pages
git push origin main
# Then enable Pages in repo settings`
    }
};

function searchTerm() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase().trim();
    const resultDiv = document.getElementById('result');
    
    if (searchInput === '') {
        resultDiv.innerHTML = '<p style="color: #ff6b6b;">Please enter a term to search!</p>';
        return;
    }
    
    const term = techTerms[searchInput];
    
    if (term) {
        resultDiv.innerHTML = `
            <h2>${term.title}</h2>
            <div class="explanation">${term.explanation}</div>
            <div class="code-block">${term.code}</div>
        `;
    } else {
        resultDiv.innerHTML = `
            <p style="color: #ff6b6b;">Term not found!</p>
            <p>Try: API, Database, Git, Deploy</p>
        `;
    }
}

// Allow Enter key to search
document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchTerm();
    }
});
