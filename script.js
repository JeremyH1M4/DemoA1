'use strict';
const name = prompt('Name your hero');

const BASEHP = 100;
const BASEATK = 1;

const atk = BASEATK * 1
const hp = BASEHP * 1

class Character {
    constructor(name, hp, atk) {
        this.name = name;
        this.hp = hp;
        this.atk = atk;
    }
};

console.log(name)
console.log(hp + " " + "HP")
console.log(atk + " " + "ATK")
