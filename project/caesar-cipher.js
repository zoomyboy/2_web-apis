function convertChar(char, move) {
    const chars = [...Array(26)].map((c, k) => String.fromCharCode(k + 97));

    if (chars.indexOf(char) === -1) {
        return char;
    }

    const newIndex = (chars.indexOf(char) + parseInt(move)) % chars.length;
    return chars[newIndex];
}

[binary, script, text, move] = process.argv;

text = text.toLowerCase().split('').map(c => convertChar(c, move)).join('');
console.log(text);