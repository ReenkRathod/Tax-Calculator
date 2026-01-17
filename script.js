// script.js

// Tax Rate Database - Maps tax rates to countries
const taxRateDatabase = {
    18: ['Singapore', 'Hungary', 'Luxembourg'],
    20: ['India', 'Estonia', 'Czech Republic', 'Poland'],
    21: ['Netherlands', 'Spain', 'Ireland'],
    22: ['USA (Federal Average)', 'South Korea', 'Switzerland'],
    23: ['Canada', 'New Zealand', 'Austria'],
    24: ['Germany', 'Australia', 'Japan'],
    25: ['UK', 'Sweden', 'Norway', 'Israel'],
    27: ['France', 'Italy'],
    30: ['Belgium', 'Finland'],
    33: ['Portugal', 'Denmark']
};

// Get DOM elements
const taxForm = document.getElementById('taxForm');
const resultsDiv = document.getElementById('results');
const errorMessage = document.getElementById('errorMessage');
const lookupBtn = document.getElementById('lookupBtn');
const lookupResults = document.getElementById('lookupResults');
const lookupError = document.getElementById('lookupError');

// Tax Calculator Function
function calculateTax(income, year, deductions) {
    // Determine tax rate based on year
    let taxRate;
    
    if (year >= 2020 && year <= 2024) {
        taxRate = 22;
    } else if (year >= 2025 && year <= 2029) {
        taxRate = 24;
    } else if (year >= 2030 && year <= 2034) {
        taxRate = 20;
    } else if (year >= 2035 && year <= 2039) {
        taxRate = 25;
    } else if (year >= 2040 && year <= 2044) {
        taxRate = 18;
    }

    // Calculate taxable income
    const taxableIncome = income - deductions;

    // Calculate tax amount
    const taxAmount = taxableIncome * (taxRate / 100);

    // Calculate net income
    const netIncome = income - taxAmount;

    // Calculate effective tax rate
    const effectiveRate = (taxAmount / income) * 100;

    return {
        taxRate,
        taxableIncome,
        taxAmount,
        netIncome,
        effectiveRate
    };
}

// Format currency
function formatCurrency(amount) {
    return 'Rs.' + amount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Format percentage
function formatPercentage(rate) {
    return rate.toFixed(2) + '%';
}

// Handle form submission
taxForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Hide previous messages
    errorMessage.classList.add('hidden');
    resultsDiv.classList.add('hidden');

    // Get form values
    const income = parseFloat(document.getElementById('income').value);
    const taxYear = parseInt(document.getElementById('taxYear').value);
    const deductions = parseFloat(document.getElementById('deductions').value) || 0;

    // Validation
    if (!income || income <= 0) {
        errorMessage.textContent = 'Income must be greater than 0';
        errorMessage.classList.remove('hidden');
        return;
    }

    if (!taxYear) {
        errorMessage.textContent = 'Please select a tax year';
        errorMessage.classList.remove('hidden');
        return;
    }

    if (deductions < 0) {
        errorMessage.textContent = 'Deductions cannot be negative';
        errorMessage.classList.remove('hidden');
        return;
    }

    if (deductions > income) {
        errorMessage.textContent = 'Deductions cannot exceed income';
        errorMessage.classList.remove('hidden');
        return;
    }

    // Calculate tax
    const results = calculateTax(income, taxYear, deductions);

    // Display results
    document.getElementById('taxRate').textContent = formatPercentage(results.taxRate);
    document.getElementById('taxableIncome').textContent = formatCurrency(results.taxableIncome);
    document.getElementById('taxAmount').textContent = formatCurrency(results.taxAmount);
    document.getElementById('netIncome').textContent = formatCurrency(results.netIncome);
    document.getElementById('effectiveRate').textContent = formatPercentage(results.effectiveRate);

    // Show results
    resultsDiv.classList.remove('hidden');
});

// Handle tax rate lookup
lookupBtn.addEventListener('click', function() {
    // Hide previous messages
    lookupResults.classList.add('hidden');
    lookupError.classList.add('hidden');

    // Get custom rate
    const customRate = parseFloat(document.getElementById('customRate').value);

    // Validation
    if (!customRate || customRate < 0 || customRate > 100) {
        lookupError.textContent = 'Please enter a valid tax rate between 0 and 100';
        lookupError.classList.remove('hidden');
        return;
    }

    // Look up countries
    const countries = taxRateDatabase[customRate];

    if (countries && countries.length > 0) {
        // Display rate
        document.getElementById('displayRate').textContent = customRate;

        // Clear previous list
        const countriesList = document.getElementById('countriesList');
        countriesList.innerHTML = '';

        // Add countries to list
        countries.forEach(function(country) {
            const li = document.createElement('li');
            li.textContent = country;
            countriesList.appendChild(li);
        });

        // Show results
        lookupResults.classList.remove('hidden');
    } else {
        // No countries found
        lookupError.textContent = 'No country found with this exact tax rate. Try rates like 18%, 20%, 22%, 24%, or 25%.';
        lookupError.classList.remove('hidden');
    }
});

// Allow Enter key to trigger lookup
document.getElementById('customRate').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        lookupBtn.click();
    }
});