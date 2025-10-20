/*
This is a script to add hombrew items from the Realm Of Bradendor Dnd Campaign into MPMB

This is version 1.0, updated 10/20/25
*/

var iFileName = "ROB.js";

SourceList["ROB"] = {
    name: "Realm of Bradendor",
    abbreviation: "ROB",
};

MagicItemsList["grapple gun"] = {
    name: "Grapple Gun",
    source: [["ROB", 1]],
    type: "wondrous item",
    rarity: "uncommon",
    weight: 5,
    description: "As an action, I can fire the grappling hook at a surface or object up to 30 ft away. If the hook hits, I can either pull myself to the anchor point, or pull an object weighing up to 250 lbs towards me. While pulling an object, I am anchored in place.",
    descriptionFull: "This handheld device launches a metal claw attached to a sturdy rope. As an action, you can aim and fire the grapple gun at a point on a surface or an object you can see within 30 feet. Make a Dexterity (Acrobatics) check to see if the hook catches securely. The DC is determined by the DM based on the target's material and shape (e.g., DC 10 for a wooden beam, DC 15 for a crumbling stone ledge).\n\nOn a success, the hook anchors itself. You can then use a bonus action to activate the retraction mechanism:\n\u2022 Pull Self: You are pulled to the anchor point. You travel in a straight line. If you hit an obstacle, you stop.\n\u2022 Pull Object: You can pull an object weighing up to 250 lbs. towards you. While doing so, you are magically anchored and cannot be moved against your will.",
    attunement: false,
    action: [["action", " (fire)"], ["bonus action", " (retract)"]],
    weaponsAdd: ["Grapple Gun"],
    weaponOptions: {
        regExpSearch: /^(?=.*grapple)(?=.*gun).*$/i,
        name: "Grapple Gun",
        source: [["ROB", 1]],
        ability: 2, // Dexterity
        type: "Wondrous Item",
        damage: ["", "", "grapple"],
        range: "30 ft",
        description: "Make a Dexterity (Acrobatics) check to hit a surface or object.",
        abilitytodamage: false
    }
};

MagicItemsList["potion of mana recovery"] = {
    name: "Potion of Mana Recovery",
    source: [["ROB", 2]],
    type: "potion",
    description: "A potion that restores magical energy.",
    allowDuplicates: true,
    action: ["action", "Drink Potion"],
    choices: ["Mana", "Greater Mana"],
    "mana": {
        name: "Mana Potion",
        rarity: "uncommon",
        description: "As an action, I can drink this potion to recover one expended spell slot of 3rd level or lower.",
        weight: 0.5,
        usages: 1,
        recovery: "never"
    },
    "greater mana": {
        name: "Greater Mana Potion",
        sortname: "Mana Potion, Greater",
        rarity: "rare",
        description: "As an action, I can drink this potion to recover one expended spell slot of 4th level or lower.",
        weight: 0.5,
        usages: 1,
        recovery: "never"
    }
};