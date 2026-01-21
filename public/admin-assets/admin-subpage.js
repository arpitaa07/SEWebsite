/* Admin Core Logic for Sub-pages */

function liveUpdate(input) {
    const selector = input.getAttribute('data-selector');
    const type = input.getAttribute('data-type') || 'text';
    const elements = document.querySelectorAll(selector);

    elements.forEach(el => {
        if (type === 'image') {
            el.src = input.value;
            if (el.srcset) el.srcset = '';
        } else if (type === 'href') {
            el.href = input.value;
        } else {
            el.innerHTML = input.value;
        }
    });
}

function saveChanges() {
    const savedConfig = JSON.parse(localStorage.getItem('admin_website_config_v2') || '{}');
    const subpageConfig = {};

    document.querySelectorAll('#admin-panel-sub [data-selector]').forEach(input => {
        const selector = input.getAttribute('data-selector');
        const type = input.getAttribute('data-type') || 'text';
        subpageConfig[selector] = {
            value: input.value,
            type: type
        };
    });

    const finalConfig = { ...savedConfig, ...subpageConfig };
    localStorage.setItem('admin_website_config_v2', JSON.stringify(finalConfig));
    alert('Changes saved successfully!');
}

function applySavedConfig() {
    const savedConfig = JSON.parse(localStorage.getItem('admin_website_config_v2') || '{}');

    for (const selector in savedConfig) {
        if (selector.startsWith('dynamic_')) continue;
        const elements = document.querySelectorAll(selector);
        const data = savedConfig[selector];

        elements.forEach(el => {
            if (data.type === 'image') {
                el.src = data.value;
                if (el.srcset) el.srcset = '';
            } else if (data.type === 'href') {
                el.href = data.value;
            } else if (data.type === 'font-family') {
                el.style.fontFamily = data.value;
            } else if (data.type === 'font-size') {
                el.style.fontSize = data.value;
            } else if (data.type === 'color') {
                el.style.color = data.value;
            } else {
                el.innerHTML = data.value;
            }
        });
    }
}

function toggleAdmin() {
    const panel = document.getElementById('admin-panel-sub');
    const overlay = document.getElementById('admin-login-overlay');

    if (localStorage.getItem('admin_authenticated') === 'true') {
        panel.classList.toggle('active');
        if (panel.classList.contains('active')) populateFields();
    } else {
        overlay.style.display = 'flex';
    }
}

function login() {
    const pass = document.getElementById('admin-pass').value;
    if (pass === 'admin123') {
        localStorage.setItem('admin_authenticated', 'true');
        document.getElementById('admin-login-overlay').style.display = 'none';
        document.getElementById('admin-panel-sub').classList.add('active');
        populateFields();
    } else {
        alert('Invalid Password');
    }
}

function populateFields() {
    const savedConfig = JSON.parse(localStorage.getItem('admin_website_config_v2') || '{}');

    document.querySelectorAll('#admin-panel-sub [data-selector]').forEach(input => {
        const selector = input.getAttribute('data-selector');
        const type = input.getAttribute('data-type') || 'text';
        const element = document.querySelector(selector);

        if (element) {
            if (savedConfig[selector]) {
                input.value = savedConfig[selector].value;
            } else {
                if (type === 'image') input.value = element.src;
                else if (type === 'href') input.value = element.getAttribute('href');
                else input.value = (element.innerText || element.textContent).replace(/\s+/g, ' ').trim();
            }
        }
    });
}

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    applySavedConfig();

    // Check if coming from main admin (already authenticated)
    if (localStorage.getItem('admin_authenticated') === 'true') {
        // Option to show a small indicator or just wait for toggle
    }
});

// Image Upload Logic
function triggerFileUpload(btn) {
    // Find the sibling file input
    const wrapper = btn.closest('.image-input-wrapper');
    const fileInput = wrapper.querySelector('.hidden-file-input');
    if (fileInput) {
        fileInput.click();
    }
}

function handleImageUpload(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];

        // Check size (limit to 2MB to be safe for localStorage)
        if (file.size > 2 * 1024 * 1024) {
            alert('File is too large! Please choose an image under 2MB.');
            input.value = ''; // Reset
            return;
        }

        const reader = new FileReader();

        reader.onload = function (e) {
            const base64String = e.target.result;

            // Find sibling text input
            const wrapper = input.closest('.image-input-wrapper');
            const textInput = wrapper.querySelector('.dash-input[data-type="image"]');

            if (textInput) {
                textInput.value = base64String;
                // Trigger live update manually since direct assignment doesn't trigger oninput
                liveUpdate(textInput);
            }
        }

        reader.readAsDataURL(file);
    }
}

