[binary, script, type] = process.argv;

const wins = {
    rock: 'scissors',
    scissors: 'paper',
    paper: 'rock',
};

const types = ['rock', 'paper', 'scissors'];

if (!types.includes(type)) {
    throw new Error('Type must be rock, paper or scissors');
}

const computerType = types[Math.floor(Math.random() * types.length)];

if (computerType === type) {
    console.log('draw');
}

if (wins[computerType] === type) {
    console.log('lose');
}

if (wins[type] === computerType) {
    console.log('win');
}