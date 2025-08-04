window.Telegram.WebApp.ready();

document.getElementById('enrollmentForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const phoneNumber = document.getElementById('phoneNumber').value.trim();
    const courseSelection = document.getElementById('courseSelection').value;
    const paymentReceipt = document.getElementById('paymentReceipt').files[0];
    
    const phoneError = document.getElementById('phoneError');
    const formError = document.getElementById('formError');
    
    // Client-side phone number validation
    const ethiopianPhoneRegex = /^((\+251)|0)?(9|7)[0-9]{8}$/;
    if (!ethiopianPhoneRegex.test(phoneNumber)) {
        phoneError.textContent = "Invalid Ethiopian phone number format.";
        return;
    } else {
        phoneError.textContent = "";
    }

    if (!paymentReceipt) {
        formError.textContent = "Please upload a payment receipt image.";
        return;
    } else {
        formError.textContent = "";
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        // The result is a data URL (Base64 string)
        const base64Image = e.target.result.split(',')[1];
        
        const data = {
            full_name: fullName,
            phone_number: phoneNumber,
            course_selection: courseSelection,
            payment_receipt_base64: base64Image
        };

        // Send data to the bot
        window.Telegram.WebApp.sendData(JSON.stringify(data));
        
        // After sending, close the Mini App
        window.Telegram.WebApp.close();
    };
    reader.onerror = function(error) {
        console.error("Error reading file:", error);
        formError.textContent = "Error reading payment receipt. Please try again.";
    };
    reader.readAsDataURL(paymentReceipt);
});
