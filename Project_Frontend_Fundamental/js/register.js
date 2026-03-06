const registerForm = document.getElementById("registerForm");
const fullNameInput = document.getElementById("fullName");
const fullNameError = document.getElementById("fullNameError");

const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

const passwordInput = document.getElementById("password");
const passwordError = document.getElementById("passwordError");

const confirmPasswordInput = document.getElementById("confirmPassword");
const confirmPasswordError = document.getElementById("confirmPasswordError");

const formMessage = document.getElementById("formMessage");

// validate họ tên
const validateFullName = () => {
    const fullNameValue = fullNameInput.value.trim();
    let isValid = true;

    if(fullNameValue === "") {
        isValid = false;
        fullNameInput.classList.add("error");
        fullNameError.textContent = "Họ và tên không được để trống";
    }else {
        fullNameInput.classList.remove("error");
        fullNameError.textContent = "";
    }
    return isValid;
}

// Kiếm tr định dạng người dung nhập vào ô dữ liệu
const isEmailFormatValid = (email) =>{
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Kiếm tra xem trùng mail không
const isEmailUnique = (email) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const existedUser = users.find((user) => user.email === email);
    return !existedUser;
}

// full validate email
const validateEmail = () => {
    const emailValue = emailInput.value.trim();
    let isValid = true;

    if (emailValue === "") {
        isValid = false;
        emailInput.classList.add("error");
        emailError.textContent = "Email không được để trống";
    } else if (!isEmailFormatValid(emailValue)) {
        isValid = false;
        emailInput.classList.add("error");
        emailError.textContent = "Email không đúng định dạng";
    } else if (!isEmailUnique(emailValue)) {
        isValid = false;
        emailInput.classList.add("error");
        emailError.textContent = "Email đã được sử dụng";
    } else {
        emailInput.classList.remove("error");
        emailError.textContent = "";
    }

    return isValid;
}

//  validate pass
const validatePassword = () => {
    const passwordValue = passwordInput.value;
    let isValid = true;

    if (passwordValue.trim() === "") {
        isValid = false;
        passwordInput.classList.add("error");
        passwordError.textContent = "Mật khẩu không được để trống";
    } else if (passwordValue.length < 8) {
        isValid = false;
        passwordInput.classList.add("error");
        passwordError.textContent = "Mật khẩu phải có ít nhất 8 ký tự";
    } else {
        passwordInput.classList.remove("error");
        passwordError.textContent = "";
    }

    return isValid;
};

// validate xác nhận mật khẩu
const validateConfirmPassword = () => {
    const passwordValue = passwordInput.value;
    const confirmPasswordValue = confirmPasswordInput.value;
    let isValid = true;

    if (confirmPasswordValue.trim() === "") {
        isValid = false;
        confirmPasswordInput.classList.add("error");
        confirmPasswordError.textContent = "Mật khẩu xác nhận không được để trống";
    } else if (confirmPasswordValue !== passwordValue) {
        isValid = false;
        confirmPasswordInput.classList.add("error");
        confirmPasswordError.textContent = "Mật khẩu xác nhận phải trùng với mật khẩu";
    } else {
        confirmPasswordInput.classList.remove("error");
        confirmPasswordError.textContent = "";
    }

    return isValid;
};

// sử lý submit
const handleRegisterSubmit = (event) => {

    event.preventDefault();

    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    if(!isFullNameValid || !isEmailValid || !isPasswordValid || !isConfirmPasswordValid){
        
        if (formMessage) {
            formMessage.textContent = "Thông tin đăng ký không hợp lệ. Vui lòng kiểm tra lại.";
            formMessage.classList.remove("success");
            formMessage.classList.add("error");
        }

        return;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const newUser = {
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passwordInput.value
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    if (formMessage) {
        formMessage.textContent = "Đăng ký thành công!";
        formMessage.classList.remove("error");
        formMessage.classList.add("success");
    }

}
registerForm.addEventListener("submit", handleRegisterSubmit);

