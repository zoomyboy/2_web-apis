
function translateWord(word) {
    if (/[aeiou]/.test(word.toLowerCase().charAt(0))) {
        return word + 'way';
    }

    if (/[aeiou]/.test(word.toLowerCase().charAt(1))) {
        const a = word.split('');

        a.push(a.shift());
        a.push('a');
        a.push('y');

        return a.join('');
    }

    const a = word.split('');

    const r = a.splice(0, 2);
    return [...a, ...r, 'ay'].join('');
}

[binary, script, text] = process.argv;

const words = text.split(' ');

const translatedWords = text.split(' ').map(word => translateWord(word));

console.log(translatedWords.join(' '));