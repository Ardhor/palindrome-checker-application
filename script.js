const checkBtn = document.getElementById("checkBtn")

checkBtn.addEventListener("click", checkPalindromeText)

function isPalindrome(str) {
    const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, "")
    console.log(cleanStr)

    const reverseStr = cleanStr.split("").reverse().join("")
    console.log(reverseStr)

    return cleanStr === reverseStr
}

function checkPalindromeText() {
    const inputText = document.getElementById("inputText")
    const resultDiv = document.getElementById("result")

    // isPalindrome(inputTextValue)
    
    if (isPalindrome(inputText.value)) {
        const cleanInput = inputText.value.replace(/[^a-z0-9]/g, "")
        resultDiv.textContent = `"${cleanInput} is a Palondrime"`
    } else {
        const cleanInput = inputText.value.replace(/[^a-z0-9]/g, "")
        resultDiv.textContent = `"${cleanInput} is not a Palondrime"`
    }
    
    inputText.value = "";
    resultDiv.classList.add("fadeIn")
}