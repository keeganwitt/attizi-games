import { rexFruits, rexVeggies, rexFruitsArt, rexVeggiesArt, rexFoodArt, renderRexRound } from "./rex.js";
import { balloonArt, renderBalloonRound } from "./balloons.js";
import { barnyardAnimals, barnyardArt, renderBarnyardRound } from "./barnyard.js";
import { zooAnimals, zooArt, renderZooRound } from "./zoo.js";
import { fireflyCounts, firefliesArt, renderFirefliesRound } from "./fireflies.js";
import { fishColors, fishNumbers, fishArt, renderFishRound } from "./fish.js";
import { basketColorOptions, basketSizeOptions, basketsArt, renderBasketsRound } from "./baskets.js";
import { xylophoneFreeOptions, xylophoneCopyOptions, xylophoneArt, renderXylophoneRound } from "./xylophone.js";
import { buildingColorOptions, buildingSizeOptions, buildingsArt, renderBuildingsRound } from "./buildings.js";
import { trainColorOptions, trainShapeOptions, trainNumberOptions, trainArt, renderTrainRound } from "./train.js";
import { bridgeColorOptions, bridgeShapeOptions, bridgeArt, renderBridgeRound } from "./bridge.js";
import {
  clothingById,
  dressupBoyOutfits,
  dressupGirlOutfits,
  dressupArt,
  dressupBoyArt,
  dressupGirlArt,
  renderDressupRound,
} from "./dressup.js";
import { bodyParts, bodyPartsArt, renderBodyPartsRound } from "./bodyparts.js";
import {
  athomeRoutines,
  athomeNeedOptions,
  athomeArt,
  athomeRoutinesArt,
  athomeNeedArt,
  renderAtHomeRound,
} from "./athome.js";
import { dinoCarOptions, dinoCarsArt, renderDinoCarsRound } from "./dinocars.js";
import { slimeColorOptions, slimeSizeOptions, slimeArt, renderSlimeRound } from "./slime.js";
import {
  aslSnackRoutines,
  aslPracticeOptions,
  aslArt,
  aslSnackArt,
  aslPracticeArt,
  renderAslRound,
} from "./asl.js";

const colors = [
  ["Red", "#ed4b42"], ["Blue", "#4c91ec"], ["Yellow", "#f4bd3f"],
  ["Green", "#57b954"], ["Purple", "#9c67d7"], ["Orange", "#f78b32"],
  ["Pink", "#ef8cbb"], ["Black", "#25232a"], ["White", "#ffffff"],
].map(([label, color]) => ({ label, color }));

const letters = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ", (label) => ({ label, letter: label, color: "#f5bc64" }));
const balloonLetterColors = ["#ed4b42", "#4c91ec", "#f4bd3f", "#57b954", "#9c67d7", "#f78b32", "#ef8cbb"];
const balloonLetters = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ", (label, index) => ({
  label,
  letter: label,
  color: balloonLetterColors[index % balloonLetterColors.length],
}));

const games = [
  { id: "rex", title: "Feed the T. rex", topic: "Colors, Letters, Fruits & Veggies", tint: "#eaf5d8", edge: "#d2e5ba",
    listed: true, image: "rex-ready", submenuPrompt: "What should Rex eat?", submenu: ["colors", "letters", "rex-fruits", "rex-veggies"] },
  { id: "colors", title: "Feed the T. rex", topic: "Colors", tint: "#eaf5d8", edge: "#d2e5ba", options: colors,
    image: "colors", parent: "rex", rex: true, finishTitle: "Rex is full!", finishCopy: "Rex’s tummy is full!",
    prompt: (item) => ({ voice: item.label.toLowerCase() }) },
  { id: "letters", title: "T. rex ABCs", topic: "Letters", tint: "#f1e8fc", edge: "#e5d5f6", options: letters,
    image: "letters", parent: "rex", rex: true, finishTitle: "Rex is full!", finishCopy: "Rex’s tummy is full!",
    prompt: (item) => ({ voice: item.label.toLowerCase() }) },
  { id: "rex-fruits", title: "Feed the T. rex", topic: "Fruits", tint: "#fff3dc", edge: "#f0d5a8", options: rexFruits,
    art: rexFruitsArt, parent: "rex", rex: true, finishTitle: "Rex is full!", finishCopy: "Rex’s tummy is full!",
    prompt: (item) => ({ voice: item.voice }) },
  { id: "rex-veggies", title: "Feed the T. rex", topic: "Vegetables", tint: "#e6f7df", edge: "#bfe3b6", options: rexVeggies,
    art: rexVeggiesArt, parent: "rex", rex: true, finishTitle: "Rex is full!", finishCopy: "Rex’s tummy is full!",
    prompt: (item) => ({ voice: item.voice }) },
  { id: "balloons", title: "Balloon Pop", topic: "Colors & Letters", tint: "#eaf7ff", edge: "#c8e4f4",
    listed: true, art: balloonArt, submenuPrompt: "What should we pop?", submenu: ["balloons-colors", "balloons-letters"] },
  { id: "balloons-colors", title: "Balloon Pop", topic: "Colors", tint: "#eaf7ff", edge: "#c8e4f4", options: colors,
    image: "colors", parent: "balloons", renderRound: renderBalloonRound, finishClip: "balloon-all-done.mp3",
    finishTitle: "Hooray!", finishCopy: "You popped all the balloons!",
    prompt: (item) => ({
      text: `Pop the ${item.label.toLowerCase()} balloons!`,
      clip: `balloon-${item.label.toLowerCase()}.mp3`,
    }) },
  { id: "balloons-letters", title: "Balloon ABCs", topic: "Letters", tint: "#f1e8fc", edge: "#e5d5f6", options: balloonLetters,
    image: "letters", parent: "balloons", renderRound: renderBalloonRound, finishClip: "balloon-all-done.mp3",
    finishTitle: "Hooray!", finishCopy: "You popped all the balloons!",
    prompt: (item) => ({
      text: `Pop the letter ${item.label} balloons!`,
      clip: `balloon-letter-${item.label.toLowerCase()}.mp3`,
    }) },
  { id: "animals", title: "Animal Scenes", topic: "Animals", tint: "#eef7e0", edge: "#d4e6b8",
    listed: true, image: "animals", submenuPrompt: "Where should we visit?", submenu: ["barnyard", "zoo"] },
  { id: "barnyard", title: "Barnyard", topic: "Barnyard", tint: "#eef7e0", edge: "#d4e6b8",
    art: barnyardArt, parent: "animals", options: barnyardAnimals, renderRound: renderBarnyardRound,
    finishClip: "barnyard-all-done.mp3", finishTitle: "Hooray!", finishCopy: "You met all the barnyard friends!",
    prompt: (item) => ({
      text: `Who says “${item.sound}”?`,
      clip: `barnyard-${item.id}.mp3`,
    }) },
  { id: "zoo", title: "Zoo", topic: "Zoo", tint: "#eef7e0", edge: "#d4e6b8",
    art: zooArt, parent: "animals", options: zooAnimals, renderRound: renderZooRound,
    finishClip: "zoo-all-done.mp3", finishTitle: "Hooray!", finishCopy: "You met all the zoo friends!",
    prompt: (item) => ({
      text: `Who says “${item.sound}”?`,
      clip: `zoo-${item.id}.mp3`,
    }) },
  { id: "fireflies", title: "Catch Fireflies", topic: "Counting", tint: "#e6ecfc", edge: "#c8d5f5",
    listed: true, art: firefliesArt, options: fireflyCounts, renderRound: renderFirefliesRound,
    finishClip: "fireflies-all-done.mp3", finishTitle: "Awesome job!", finishCopy: "Your firefly jar is glowing!",
    prompt: (item) => ({
      text: `Catch ${item.count} ${item.count === 1 ? "firefly" : "fireflies"}!`,
      clip: `fireflies-catch-${item.count}.mp3`,
    }) },
  { id: "fish", title: "Swimming Fish", topic: "Colors & Numbers", tint: "#e3f5fd", edge: "#bfe3f5",
    listed: true, art: fishArt, submenuPrompt: "Which fish should we find?", submenu: ["fish-colors", "fish-numbers"] },
  { id: "fish-colors", title: "Swimming Fish", topic: "Colors", tint: "#e3f5fd", edge: "#bfe3f5",
    options: fishColors, image: "colors", parent: "fish", renderRound: renderFishRound,
    finishClip: "fish-all-done.mp3", finishTitle: "Splish splash!", finishCopy: "You found all the fish!",
    prompt: (item) => ({
      text: `Tap the ${item.label.toLowerCase()} fish!`,
      clip: `fish-${item.label.toLowerCase()}.mp3`,
    }) },
  { id: "fish-numbers", title: "Fish Numbers", topic: "Numbers", tint: "#fff1cc", edge: "#f1e1ae",
    options: fishNumbers, image: "counting", parent: "fish", renderRound: renderFishRound,
    finishClip: "fish-all-done.mp3", finishTitle: "Splish splash!", finishCopy: "You found all the fish!",
    prompt: (item) => ({
      text: `Tap the number ${item.number} fish!`,
      clip: `fish-${item.number}.mp3`,
    }) },
  { id: "baskets", title: "Sorting Baskets", topic: "Colors & Sizes", tint: "#fff0dc", edge: "#f2d5b1",
    listed: true, art: basketsArt, submenuPrompt: "How should we sort?", submenu: ["baskets-colors", "baskets-sizes"] },
  { id: "baskets-colors", title: "Sorting Baskets", topic: "Colors", tint: "#fff0dc", edge: "#f2d5b1",
    options: basketColorOptions, image: "colors", parent: "baskets", renderRound: renderBasketsRound,
    finishClip: "baskets-all-done.mp3", finishTitle: "All sorted!", finishCopy: "You sorted everything!",
    prompt: (item) => ({
      text: `Put this in the ${item.label.toLowerCase()} basket!`,
      clip: `baskets-${item.label.toLowerCase()}.mp3`,
    }) },
  { id: "baskets-sizes", title: "Big & Small Baskets", topic: "Big & Small", tint: "#e7f5e8", edge: "#d0e9d6",
    options: basketSizeOptions, image: "shapes", parent: "baskets", renderRound: renderBasketsRound,
    finishClip: "baskets-all-done.mp3", finishTitle: "All sorted!", finishCopy: "You sorted everything!",
    prompt: (item) => ({
      text: `Put the ${item.size} one in the ${item.size} basket!`,
      clip: `baskets-${item.size}.mp3`,
    }) },
  { id: "xylophone", title: "Monster Band", topic: "Music", tint: "#fde9ef", edge: "#f1d5e1",
    listed: true, art: xylophoneArt, submenuPrompt: "How should we play music?", submenu: ["xylophone-free", "xylophone-copy"] },
  { id: "xylophone-free", title: "Monster Band", topic: "Free Play", tint: "#fde9ef", edge: "#f1d5e1",
    options: xylophoneFreeOptions, image: "music", parent: "xylophone", renderRound: renderXylophoneRound,
    finishClip: "xylophone-all-done.mp3", finishTitle: "Bravo!", finishCopy: "What a great concert!",
    prompt: () => ({
      text: "Tap the rainbow bars to make music!",
      clip: "xylophone-free.mp3",
    }) },
  { id: "xylophone-copy", title: "Copy the Tune", topic: "Copy the Tune", tint: "#f1e8fc", edge: "#e5d5f6",
    options: xylophoneCopyOptions, image: "music", parent: "xylophone", renderRound: renderXylophoneRound,
    finishClip: "xylophone-all-done.mp3", finishTitle: "Bravo!", finishCopy: "What a great concert!",
    prompt: () => ({
      text: "Listen, then tap the glowing monster!",
      clip: "xylophone-copy.mp3",
    }) },
  { id: "buildings", title: "Stack Buildings", topic: "Colors & Sizes", tint: "#e8f3ff", edge: "#cde0f8",
    listed: true, art: buildingsArt, submenuPrompt: "How should we build?", submenu: ["buildings-colors", "buildings-sizes"] },
  { id: "buildings-colors", title: "Stack Buildings", topic: "Colors", tint: "#e8f3ff", edge: "#cde0f8",
    options: buildingColorOptions, image: "colors", parent: "buildings", renderRound: renderBuildingsRound,
    finishClip: "buildings-all-done.mp3", finishTitle: "Awesome tower!", finishCopy: "Look at that tall building!",
    prompt: (item) => ({
      text: `Stack the ${item.label.toLowerCase()} floor!`,
      clip: item.clip,
    }) },
  { id: "buildings-sizes", title: "Big to Small Tower", topic: "Big to Small", tint: "#fff1cc", edge: "#f1e1ae",
    options: buildingSizeOptions, image: "shapes", parent: "buildings", renderRound: renderBuildingsRound,
    finishClip: "buildings-all-done.mp3", finishTitle: "Awesome tower!", finishCopy: "Look at that tall building!",
    prompt: () => ({
      text: "Stack the biggest floor next!",
      clip: "buildings-biggest.mp3",
    }) },
  { id: "train", title: "Load the Train", topic: "Colors, Shapes & Numbers", tint: "#eaf7e8", edge: "#c8e5c4",
    listed: true, art: trainArt, submenuPrompt: "What should we load?", submenu: ["train-colors", "train-shapes", "train-numbers"] },
  { id: "train-colors", title: "Color Train", topic: "Colors", tint: "#eaf7e8", edge: "#c8e5c4",
    options: trainColorOptions, image: "colors", parent: "train", renderRound: renderTrainRound,
    finishClip: "train-all-done.mp3", finishTitle: "Choo choo!", finishCopy: "You loaded the whole train!",
    prompt: () => ({
      text: "Load the matching colors onto the train!",
      clip: "train-colors.mp3",
    }) },
  { id: "train-shapes", title: "Shape Train", topic: "Shapes", tint: "#e7f5e8", edge: "#d0e9d6",
    options: trainShapeOptions, image: "shapes", parent: "train", renderRound: renderTrainRound,
    finishClip: "train-all-done.mp3", finishTitle: "Choo choo!", finishCopy: "You loaded the whole train!",
    prompt: () => ({
      text: "Load the matching shapes onto the train!",
      clip: "train-shapes.mp3",
    }) },
  { id: "train-numbers", title: "Number Train", topic: "Numbers", tint: "#fff1cc", edge: "#f1e1ae",
    options: trainNumberOptions, image: "counting", parent: "train", renderRound: renderTrainRound,
    finishClip: "train-all-done.mp3", finishTitle: "Choo choo!", finishCopy: "You loaded the whole train!",
    prompt: () => ({
      text: "Load the matching numbers onto the train!",
      clip: "train-numbers.mp3",
    }) },
  { id: "bridge", title: "Fix the Bridge", topic: "Colors & Shapes", tint: "#fff3d6", edge: "#eed9a6",
    listed: true, art: bridgeArt, submenuPrompt: "How should we fix the bridge?", submenu: ["bridge-colors", "bridge-shapes"] },
  { id: "bridge-colors", title: "Fix the Bridge", topic: "Colors", tint: "#fff3d6", edge: "#eed9a6",
    options: bridgeColorOptions, image: "colors", parent: "bridge", renderRound: renderBridgeRound,
    finishClip: "bridge-all-done.mp3", finishTitle: "Hooray!", finishCopy: "You fixed every bridge!",
    prompt: (item) => ({
      text: `Fix the bridge with the ${item.label.toLowerCase()} piece!`,
      clip: `bridge-${item.label.toLowerCase()}.mp3`,
    }) },
  { id: "bridge-shapes", title: "Shape Bridge", topic: "Shapes", tint: "#e7f5e8", edge: "#d0e9d6",
    options: bridgeShapeOptions, image: "shapes", parent: "bridge", renderRound: renderBridgeRound,
    finishClip: "bridge-all-done.mp3", finishTitle: "Hooray!", finishCopy: "You fixed every bridge!",
    prompt: (item) => ({
      text: `Fix the bridge with the ${item.label.toLowerCase()} piece!`,
      clip: `bridge-${item.label.toLowerCase()}.mp3`,
    }) },
  { id: "dressup", title: "Dress Up", topic: "Clothes", tint: "#fff0f4", edge: "#f1d0de",
    listed: true, art: dressupArt, submenuPrompt: "Who should we dress?", submenu: ["dressup-boy", "dressup-girl"] },
  { id: "dressup-boy", title: "Dress Up", topic: "Boy", tint: "#e6f4ff", edge: "#c5dff5",
    options: dressupBoyOutfits, art: dressupBoyArt, parent: "dressup", renderRound: renderDressupRound,
    finishClip: "dressup-all-done.mp3", finishTitle: "Looking great!", finishCopy: "You dressed up all three outfits!",
    prompt: (item) => {
      const first = clothingById[item.items[0]];
      return { text: first.promptText, clip: first.clip };
    } },
  { id: "dressup-girl", title: "Dress Up", topic: "Girl", tint: "#fff0f4", edge: "#f1d0de",
    options: dressupGirlOutfits, art: dressupGirlArt, parent: "dressup", renderRound: renderDressupRound,
    finishClip: "dressup-all-done.mp3", finishTitle: "Looking great!", finishCopy: "You dressed up all three outfits!",
    prompt: (item) => {
      const first = clothingById[item.items[0]];
      return { text: first.promptText, clip: first.clip };
    } },
  { id: "bodyparts", title: "Tickle Attizi", topic: "Body Parts", tint: "#f3e8ff", edge: "#dec9f5",
    listed: true, art: bodyPartsArt, options: bodyParts, renderRound: renderBodyPartsRound,
    finishClip: "bodyparts-all-done.mp3", finishTitle: "Hehe!", finishCopy: "Attizi is all tickled out!",
    prompt: (item) => ({ text: item.promptText, clip: item.clip }) },
  { id: "athome", title: "At Home", topic: "Routines & Needs", tint: "#fff2df", edge: "#eed4b2",
    listed: true, art: athomeArt, submenuPrompt: "What should we play at home?", submenu: ["athome-routines", "athome-need"] },
  { id: "athome-routines", title: "Daily Routines", topic: "Daily Routines", tint: "#e6f7f2", edge: "#bfe3d8",
    options: athomeRoutines, art: athomeRoutinesArt, parent: "athome", renderRound: renderAtHomeRound,
    finishClip: "athome-routines-done.mp3", finishTitle: "All ready!", finishCopy: "You helped Attizi all day long!",
    prompt: (item) => ({ text: item.steps[0].promptText, clip: item.steps[0].clip }) },
  { id: "athome-need", title: "What Do I Need?", topic: "What Do I Need?", tint: "#f2e9ff", edge: "#d8c4f4",
    options: athomeNeedOptions, art: athomeNeedArt, parent: "athome", renderRound: renderAtHomeRound,
    finishClip: "athome-need-done.mp3", finishTitle: "Great helper!", finishCopy: "You knew just what Attizi needed!",
    prompt: (item) => ({ text: item.promptText, clip: item.clip }) },
  { id: "dinocars", title: "Dino Cars", topic: "Shapes", tint: "#fff1df", edge: "#f0d3b0",
    listed: true, art: dinoCarsArt, options: dinoCarOptions, renderRound: renderDinoCarsRound,
    finishClip: "dinocars-all-done.mp3", finishTitle: "Zoom, zoom!", finishCopy: "All the dinosaurs drove away!",
    prompt: () => ({ text: "Who fits in this car?", clip: "dinocars-prompt.mp3" }) },
  { id: "slime", title: "Squish the Slime", topic: "Colors & Sizes", tint: "#e9fae6", edge: "#bee8b8",
    listed: true, art: slimeArt, submenuPrompt: "How should we squish?", submenu: ["slime-colors", "slime-sizes"] },
  { id: "slime-colors", title: "Squish the Slime", topic: "Colors", tint: "#e9fae6", edge: "#bee8b8",
    options: slimeColorOptions, image: "colors", parent: "slime", renderRound: renderSlimeRound,
    finishClip: "slime-all-done.mp3", finishTitle: "So squishy!", finishCopy: "You squished all the slimes!",
    prompt: (item) => ({ text: item.promptText, clip: item.clip }) },
  { id: "slime-sizes", title: "Big & Little Slimes", topic: "Big & Little", tint: "#e7f5e8", edge: "#d0e9d6",
    options: slimeSizeOptions, image: "shapes", parent: "slime", renderRound: renderSlimeRound,
    finishClip: "slime-all-done.mp3", finishTitle: "So squishy!", finishCopy: "You squished all the slimes!",
    prompt: (item) => ({ text: item.promptText, clip: item.clip }) },
  { id: "asl", title: "Snack Signs", topic: "ASL Routine & Practice", tint: "#e9f3ff", edge: "#c3dcfa",
    listed: true, art: aslArt, submenuPrompt: "How should we sign?", submenu: ["asl-snack", "asl-practice"] },
  { id: "asl-snack", title: "Snack Time", topic: "Snack Routine", tint: "#fff2df", edge: "#eed4b2",
    options: aslSnackRoutines, art: aslSnackArt, parent: "asl", renderRound: renderAslRound,
    finishClip: "asl-snack-done.mp3", finishTitle: "Yum!", finishCopy: "What a great snack time! You signed so well!",
    prompt: (item) => ({ text: item.steps[0].promptText, clip: item.steps[0].clip }) },
  { id: "asl-practice", title: "Practice Signs", topic: "Practice Signs", tint: "#f1e8fc", edge: "#e5d5f6",
    options: aslPracticeOptions, art: aslPracticeArt, parent: "asl", renderRound: renderAslRound,
    finishClip: "asl-practice-done.mp3", finishTitle: "Hooray!", finishCopy: "You practiced your signs so well!",
    prompt: (item) => ({ text: item.promptText, clip: item.clip }) },
];

const skills = [
  { id: "colors", title: "Colors", image: "colors", tint: "#eaf5d8", edge: "#d2e5ba",
    prompt: "Pick a colors game!",
    games: ["colors", "balloons-colors", "fish-colors", "baskets-colors", "buildings-colors", "train-colors", "bridge-colors", "slime-colors"] },
  { id: "counting", title: "Counting", art: firefliesArt, tint: "#e6ecfc", edge: "#c8d5f5",
    prompt: "Pick a counting game!",
    games: ["fireflies"] },
  { id: "numbers", title: "Numbers", image: "counting", tint: "#fff1cc", edge: "#f1e1ae",
    prompt: "Pick a numbers game!",
    games: ["fish-numbers", "train-numbers"] },
  { id: "letters", title: "Letters", image: "letters", tint: "#f1e8fc", edge: "#e5d5f6",
    prompt: "Pick a letters game!",
    games: ["letters", "balloons-letters"] },
  { id: "sizes", title: "Sizes", image: "shapes", tint: "#e7f5e8", edge: "#d0e9d6",
    prompt: "Pick a sizes game!",
    games: ["baskets-sizes", "buildings-sizes", "slime-sizes"] },
  { id: "shapes", title: "Shapes", image: "shapes", tint: "#eaf7e8", edge: "#c8e5c4",
    prompt: "Pick a shapes game!",
    games: ["train-shapes", "bridge-shapes", "dinocars"] },
  { id: "animals", title: "Animals", image: "animals", tint: "#eef7e0", edge: "#d4e6b8",
    prompt: "Pick an animals game!",
    games: ["barnyard", "zoo"] },
  { id: "music", title: "Music", image: "music", tint: "#fde9ef", edge: "#f1d5e1",
    prompt: "Pick a music game!",
    games: ["xylophone-free", "xylophone-copy"] },
  { id: "clothes", title: "Clothes", art: dressupArt, tint: "#fff0f4", edge: "#f1d0de",
    prompt: "Pick a clothes game!",
    games: ["dressup-boy", "dressup-girl"] },
  { id: "bodyparts", title: "Body Parts", art: bodyPartsArt, tint: "#f3e8ff", edge: "#dec9f5",
    prompt: "Pick a body parts game!",
    games: ["bodyparts"] },
  { id: "athome", title: "At Home", art: athomeArt, tint: "#fff2df", edge: "#eed4b2",
    prompt: "Pick an at-home game!",
    games: ["athome-routines", "athome-need"] },
  { id: "food", title: "Fruits & Veggies", art: rexFoodArt, tint: "#eaf5d8", edge: "#d2e5ba",
    prompt: "Pick a fruits & veggies game!",
    games: ["rex-fruits", "rex-veggies"] },
  { id: "asl", title: "Sign Language", art: aslArt, tint: "#e9f3ff", edge: "#c3dcfa",
    prompt: "Pick a sign language game!",
    games: ["asl-snack", "asl-practice"] },
];

const learningGoals = [
  { id: "colors", title: "Colors", games: ["colors", "balloons-colors", "fish-colors", "baskets-colors", "buildings-colors", "train-colors", "bridge-colors", "slime-colors"] },
  { id: "big-small", title: "Big & Small", games: ["baskets-sizes", "slime-sizes"] },
  { id: "big-to-small", title: "Big to Small", games: ["buildings-sizes"] },
  { id: "shapes", title: "Shapes", games: ["train-shapes", "bridge-shapes", "dinocars"] },
  { id: "counting", title: "Counting", games: ["fireflies"] },
  { id: "numbers", title: "Numbers", games: ["fish-numbers", "train-numbers"] },
  { id: "letters", title: "Letters", games: ["letters", "balloons-letters"] },
  { id: "music-free", title: "Music: Free Play", games: ["xylophone-free"] },
  { id: "music-copy", title: "Copy the Tune", games: ["xylophone-copy"] },
  { id: "animals", title: "Animals", games: ["barnyard", "zoo"] },
  { id: "bodyparts", title: "Body Parts", games: ["bodyparts"] },
  { id: "clothes", title: "Clothes", games: ["dressup-boy", "dressup-girl"] },
  { id: "fruits", title: "Fruits", games: ["rex-fruits"] },
  { id: "veggies", title: "Vegetables", games: ["rex-veggies"] },
  { id: "athome-need", title: "What Do I Need?", games: ["athome-need"] },
  { id: "athome-routines", title: "Daily Routines", games: ["athome-routines"] },
  { id: "asl-snack", title: "ASL: Snack Routine", games: ["asl-snack"] },
  { id: "asl-practice", title: "ASL: Practice Signs", games: ["asl-practice"] },
];

const legacySkillToGoals = {
  numbers: ["counting", "numbers"],
  sizes: ["big-small", "big-to-small"],
  music: ["music-free", "music-copy"],
  athome: ["athome-need", "athome-routines"],
  food: ["fruits", "veggies"],
};

const goalByGameId = new Map();
for (const goal of learningGoals) {
  for (const gameId of goal.games) goalByGameId.set(gameId, goal);
}

const hiddenGoalsStorageKey = "attizi-hidden-goals";
const legacyHiddenSkillsStorageKey = "attizi-hidden-skills";

function loadHiddenGoals() {
  try {
    const validIds = new Set(learningGoals.map(({ id }) => id));
    const raw = localStorage.getItem(hiddenGoalsStorageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return new Set();
      const filtered = new Set(parsed.filter((id) => typeof id === "string" && validIds.has(id)));
      return filtered.size >= learningGoals.length ? new Set() : filtered;
    }
    const legacyRaw = localStorage.getItem(legacyHiddenSkillsStorageKey);
    if (!legacyRaw) return new Set();
    const legacyParsed = JSON.parse(legacyRaw);
    if (!Array.isArray(legacyParsed)) return new Set();
    const expanded = legacyParsed.flatMap((id) => (typeof id === "string" ? (legacySkillToGoals[id] ?? [id]) : []));
    const filtered = new Set(expanded.filter((id) => validIds.has(id)));
    return filtered.size >= learningGoals.length ? new Set() : filtered;
  } catch {
    return new Set();
  }
}

const hiddenGoals = loadHiddenGoals();

function saveHiddenGoals() {
  try {
    localStorage.removeItem(legacyHiddenSkillsStorageKey);
    if (hiddenGoals.size === 0) {
      localStorage.removeItem(hiddenGoalsStorageKey);
    } else {
      localStorage.setItem(hiddenGoalsStorageKey, JSON.stringify([...hiddenGoals]));
    }
  } catch {}
}

function isGoalVisible(goalId) {
  return !hiddenGoals.has(goalId);
}

function isGameIdVisible(gameId) {
  const goal = goalByGameId.get(gameId);
  return !goal || isGoalVisible(goal.id);
}

function visibleSubmenuIds(entry) {
  return entry.submenu.filter(isGameIdVisible);
}

function isGameVisible(entry) {
  return entry.submenu ? visibleSubmenuIds(entry).length > 0 : isGameIdVisible(entry.id);
}

function visibleSkillGameIds(skill) {
  return skill.games.filter(isGameIdVisible);
}

function visibleSkills() {
  return skills.filter((skill) => visibleSkillGameIds(skill).length > 0);
}

function formatTopicList(topics) {
  if (topics.length <= 1) return topics[0] ?? "";
  if (topics.length === 2) return `${topics[0]} & ${topics[1]}`;
  return `${topics.slice(0, -1).join(", ")} & ${topics.at(-1)}`;
}

function visibleTopicLabel(entry) {
  if (!entry.submenu) return entry.topic;
  const visibleIds = visibleSubmenuIds(entry);
  if (visibleIds.length === entry.submenu.length) return entry.topic;
  const topics = visibleIds.map((id) => games.find((item) => item.id === id)?.topic).filter(Boolean);
  return formatTopicList(topics);
}

const home = document.querySelector("#home");
const gamesHeading = document.querySelector("#games-heading");
const browseToggle = document.querySelector("#browse-toggle");
const gameGrid = document.querySelector("#game-grid");
const brand = document.querySelector(".brand");
const backButton = document.querySelector("#back-button");
const playArea = document.querySelector("#play-area");
const board = document.querySelector("#board");
const attiziPeek = document.querySelector("#attizi-peek");
const attiziPeekBubble = attiziPeek.querySelector(".attizi-peek-bubble");
const soundToggle = document.querySelector("#sound-toggle");
const aslInsetsToggle = document.querySelector("#asl-insets-toggle");
const aslInsetsLabel = aslInsetsToggle.querySelector(".setting-label");
const headerSoundToggle = document.querySelector("#header-sound-toggle");
const headerSoundLabel = headerSoundToggle.querySelector(".sound-label");
const dialogSoundLabel = soundToggle.querySelector(".sound-label");
const installButton = document.querySelector("#install-button");
const installDialog = document.querySelector("#install-dialog");
const dialog = document.querySelector("#grownups-dialog");
const nativeApp = window.Capacitor?.isNativePlatform?.() === true;
const gameAudio = new Audio();
gameAudio.crossOrigin = "anonymous";
const roundCount = 3;
let soundOn = true;
let aslInsetsOn = true;
let game;
let answers;
let round;
let promptClip;
let audioContext;
let activeNotes = [];
let installPrompt;
let installed = nativeApp || navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
let lastGameLink;
let disposeRound;
let attiziPeekTimer;
let attiziRepeatTimer;
let attiziOnEnd;
let lastPromptAt = 0;
let pendingUpdate = false;
let backHash = "games";
let browseMode = "games";
let activeSkill;

try {
  soundOn = localStorage.getItem("attizi-sound") !== "off";
  aslInsetsOn = localStorage.getItem("attizi-asl-insets") !== "off";
} catch {}

function paintAslInsetsToggle() {
  document.documentElement.dataset.aslInsets = aslInsetsOn ? "on" : "off";
  aslInsetsToggle.setAttribute("aria-pressed", String(aslInsetsOn));
  aslInsetsLabel.textContent = aslInsetsOn ? "Signs on" : "Signs off";
}

aslInsetsToggle.addEventListener("click", () => {
  aslInsetsOn = !aslInsetsOn;
  try {
    localStorage.setItem("attizi-asl-insets", aslInsetsOn ? "on" : "off");
  } catch {}
  paintAslInsetsToggle();
});
paintAslInsetsToggle();

let soundHoldTimer;
let soundHintTimer;
let soundHoldCompleted = false;

function clearSoundHint() {
  clearTimeout(soundHintTimer);
  soundHintTimer = undefined;
}

function paintSoundToggle() {
  clearSoundHint();
  const label = soundOn ? "Sound on" : "Sound off";
  soundToggle.setAttribute("aria-pressed", String(soundOn));
  dialogSoundLabel.textContent = label;
  headerSoundToggle.setAttribute("aria-pressed", String(soundOn));
  headerSoundToggle.setAttribute("aria-label", soundOn ? "Sound on — hold to mute" : "Sound off — hold to unmute");
  headerSoundLabel.textContent = label;
  const repeat = board.querySelector(".repeat-button");
  if (repeat) updatePromptControl(repeat);
}

function toggleSound() {
  soundOn = !soundOn;
  if (!soundOn) stopSound();
  try {
    localStorage.setItem("attizi-sound", soundOn ? "on" : "off");
  } catch {}
  paintSoundToggle();
}

function updatePromptControl(button) {
  const soundAvailable = promptClip.voice || promptClip.clip || (promptClip.notes ? "AudioContext" in window : "speechSynthesis" in window);
  button.hidden = !soundOn || !soundAvailable;
}

function cancelAttiziRepeat() {
  clearTimeout(attiziRepeatTimer);
  attiziRepeatTimer = undefined;
  if (attiziOnEnd) {
    gameAudio.removeEventListener("ended", attiziOnEnd);
    attiziOnEnd = undefined;
  }
}

function stopSound() {
  cancelAttiziRepeat();
  gameAudio.pause();
  window.speechSynthesis?.cancel();
  for (const note of activeNotes) note.stop();
  activeNotes = [];
}

function clipPath(clip) {
  const file = clip.includes(".") ? clip : `${clip}.mp3`;
  if (file.includes("/")) return `./assets/audio/${file}`;
  const prefix = file.split("-", 1)[0];
  const folder = prefix === "attizi" ? "shared" : prefix;
  return `./assets/audio/${folder}/${file}`;
}

function playClip(clip) {
  if (!soundOn) return;
  stopSound();
  gameAudio.src = clipPath(clip);
  gameAudio.play().catch(() => {});
  return gameAudio;
}

function hideAttiziPeek() {
  clearTimeout(attiziPeekTimer);
  attiziPeekTimer = undefined;
  cancelAttiziRepeat();
  delete attiziPeek.dataset.state;
}

function showAttiziYay(message = "Yay! That’s right!") {
  clearTimeout(attiziPeekTimer);
  attiziPeekTimer = undefined;
  cancelAttiziRepeat();
  attiziPeekBubble.textContent = message;
  attiziPeek.dataset.state = "yay";
}

function showAttiziTryAgain(message = "Oops, not that one!", onDone = readPrompt) {
  if (attiziPeek.dataset.state === "peek") return gameAudio;
  clearTimeout(attiziPeekTimer);
  attiziPeekBubble.textContent = message;
  attiziPeek.dataset.state = "peek";
  const activeGame = game;
  const activeRound = round;
  const audio = playClip("attizi-try-again.mp3");
  const scheduleHide = (delay) => {
    clearTimeout(attiziPeekTimer);
    attiziPeekTimer = setTimeout(() => {
      attiziPeekTimer = undefined;
      delete attiziPeek.dataset.state;
    }, delay);
  };
  if (audio) {
    attiziOnEnd = () => {
      attiziOnEnd = undefined;
      scheduleHide(250);
      if (typeof onDone === "function") {
        attiziRepeatTimer = setTimeout(() => {
          attiziRepeatTimer = undefined;
          if (!playArea.hidden && game === activeGame && round === activeRound) onDone();
        }, 260);
      }
    };
    audio.addEventListener("ended", attiziOnEnd, { once: true });
    audio.addEventListener("error", () => {
      cancelAttiziRepeat();
      scheduleHide(900);
    }, { once: true });
    scheduleHide(3200);
  } else {
    scheduleHide(1400);
  }
  return audio;
}

function playRexVoice(clip) {
  return playClip(`rex-${clip}`);
}

function say(text) {
  if (!soundOn || !("speechSynthesis" in window)) return;
  stopSound();
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en";
  speech.rate = 0.85;
  window.speechSynthesis.speak(speech);
}

function playNotes(notes) {
  if (!soundOn || !("AudioContext" in window)) return;
  stopSound();
  audioContext ??= new AudioContext();
  audioContext.resume().catch(() => {});
  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = audioContext.currentTime + index * 0.23;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.15, start + 0.03);
    gain.gain.linearRampToValueAtTime(0, start + 0.2);
    oscillator.connect(gain).connect(audioContext.destination);
    activeNotes.push(oscillator);
    oscillator.addEventListener("ended", () => {
      activeNotes = activeNotes.filter((note) => note !== oscillator);
      oscillator.disconnect();
      gain.disconnect();
    }, { once: true });
    oscillator.start(start);
    oscillator.stop(start + 0.21);
  });
}

function readPrompt(event) {
  const now = performance.now();
  if (event instanceof Event && now - lastPromptAt < 450) return;
  lastPromptAt = now;
  if (promptClip.voice) {
    playRexVoice(promptClip.voice);
  } else if (promptClip.clip) {
    playClip(promptClip.clip);
  } else if (promptClip.notes) {
    playNotes(promptClip.notes);
  } else {
    say(promptClip.text);
  }
}

soundToggle.addEventListener("click", toggleSound);

function cancelHeaderSoundHold() {
  clearTimeout(soundHoldTimer);
  soundHoldTimer = undefined;
  delete headerSoundToggle.dataset.holding;
}

headerSoundToggle.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  cancelHeaderSoundHold();
  clearSoundHint();
  soundHoldCompleted = false;
  headerSoundLabel.textContent = soundOn ? "Sound on" : "Sound off";
  headerSoundToggle.setPointerCapture?.(event.pointerId);
  headerSoundToggle.dataset.holding = "true";
  soundHoldTimer = setTimeout(() => {
    soundHoldTimer = undefined;
    soundHoldCompleted = true;
    delete headerSoundToggle.dataset.holding;
    toggleSound();
  }, 900);
});

headerSoundToggle.addEventListener("pointerup", () => {
  const wasHolding = Boolean(soundHoldTimer);
  cancelHeaderSoundHold();
  if (wasHolding && !soundHoldCompleted) {
    headerSoundLabel.textContent = soundOn ? "Hold to mute" : "Hold for sound";
    clearSoundHint();
    soundHintTimer = setTimeout(() => {
      soundHintTimer = undefined;
      headerSoundLabel.textContent = soundOn ? "Sound on" : "Sound off";
    }, 1400);
  }
});

headerSoundToggle.addEventListener("pointercancel", cancelHeaderSoundHold);
headerSoundToggle.addEventListener("lostpointercapture", cancelHeaderSoundHold);
headerSoundToggle.addEventListener("contextmenu", (event) => event.preventDefault());
headerSoundToggle.addEventListener("click", (event) => {
  if (event.detail === 0) toggleSound();
});
paintSoundToggle();

function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function setPalette(element, { tint, edge }) {
  element.style.setProperty("--tint", tint);
  element.style.setProperty("--edge", edge);
}

function skillCountLabel(skill) {
  const visibleIds = visibleSkillGameIds(skill);
  const uniqueParents = new Set(visibleIds.map((id) => games.find((item) => item.id === id)?.parent ?? id)).size;
  if (uniqueParents === 1 && visibleIds.length > 1) return `${visibleIds.length} modes`;
  return `${visibleIds.length} ${visibleIds.length === 1 ? "game" : "games"}`;
}

function renderHomeGrid() {
  const isSkills = browseMode === "skills";
  gamesHeading.textContent = isSkills ? "Pick a skill" : "Pick a game";
  browseToggle.textContent = isSkills ? "By game" : "By skill";
  gameGrid.innerHTML = "";
  const items = isSkills ? visibleSkills() : games.filter((item) => item.listed && isGameVisible(item));
  for (const entry of items) {
    const link = document.createElement("a");
    link.className = "game-card";
    link.href = isSkills ? `#skill-${entry.id}` : `#play-${entry.id}`;
    setPalette(link, entry);
    const subtitle = isSkills ? skillCountLabel(entry) : visibleTopicLabel(entry);
    link.innerHTML = `
      ${entry.art ?? `<img src="./assets/images/${entry.image ?? entry.id}.webp" width="82" height="82" alt="">`}
      <span><strong>${entry.title}</strong><small>${subtitle}</small></span>
      <span class="card-arrow" aria-hidden="true">›</span>`;
    link.addEventListener("click", (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      lastGameLink = link;
      history.pushState(null, "", link.href);
      route(true);
    });
    gameGrid.append(link);
  }
}

browseToggle.addEventListener("click", () => {
  browseMode = browseMode === "skills" ? "games" : "skills";
  history.replaceState(null, "", browseMode === "skills" ? "#skills" : "#games");
  renderHomeGrid();
});

function leaveRound() {
  hideAttiziPeek();
  disposeRound?.();
  disposeRound = undefined;
}

function advanceRound() {
  round++;
  if (round === answers.length) {
    leaveRound();
    showFinish();
    return;
  }
  showRound();
  readPrompt();
}

function showRound() {
  leaveRound();
  const answer = answers[round];
  const prompt = game.prompt(answer);
  promptClip = { ...prompt, notes: answer.notes };
  const options = shuffled([answer, ...shuffled(game.options.filter((option) => option !== answer)).slice(0, 2)]);
  if (game.rex) {
    disposeRound = renderRexRound(board, {
      title: game.title, round, total: answers.length, answer, options, readPrompt,
      playVoice: playRexVoice, updatePromptControl, advanceRound,
    });
    return;
  }
  if (game.renderRound) {
    disposeRound = game.renderRound(board, {
      title: game.title, round, total: answers.length, answer, options, prompt,
      readPrompt, playClip, updatePromptControl, advanceRound, isSoundOn: () => soundOn,
      showAttiziTryAgain, showAttiziYay,
    });
    return;
  }
  board.innerHTML = `
    <div class="progress-stars" aria-label="${round} of ${roundCount} stars">${"★".repeat(round)}${"☆".repeat(roundCount - round)}</div>
    <h1 id="game-title" tabindex="-1">${game.title}</h1>
    <h2>${prompt.text}</h2>
    <div class="prompt-image" ${prompt.description ? `role="img" aria-label="${prompt.description}"` : ""}>${prompt.picture ?? ""}</div>
    <div class="choices"></div>
    <p class="feedback" role="status"></p>
    <div class="round-actions">
      <button class="pill repeat-button" type="button"><span class="speaker" aria-hidden="true"></span>Hear it</button>
      <button class="primary next-button" type="button" hidden>${round + 1 === roundCount ? "Finish" : "Next"} <span aria-hidden="true">→</span></button>
    </div>`;

  const choices = board.querySelector(".choices");
  const feedback = board.querySelector(".feedback");
  const next = board.querySelector(".next-button");
  const repeat = board.querySelector(".repeat-button");

  updatePromptControl(repeat);
  repeat.addEventListener("click", readPrompt);
  next.addEventListener("click", advanceRound);

  for (const option of options) {
    const button = document.createElement("button");
    const shape = option.kind ? ` data-kind="${option.kind}" style="--choice-color:${option.color}"` : "";
    const showLabel = option.picture !== option.label;
    button.type = "button";
    button.className = "choice";
    button.setAttribute("aria-label", option.label);
    button.innerHTML = `<span class="choice-picture"${shape} aria-hidden="true">${option.picture ?? ""}</span>
      ${showLabel ? `<span class="choice-label">${option.label}</span>` : ""}`;
    button.addEventListener("click", () => {
      if (option !== answer) {
        choices.querySelector('[data-result="wrong"]')?.removeAttribute("data-result");
        button.dataset.result = "wrong";
        feedback.textContent = "Try another one!";
        say(feedback.textContent);
        return;
      }
      button.dataset.result = "correct";
      for (const choice of choices.children) choice.disabled = true;
      const stars = board.querySelector(".progress-stars");
      stars.textContent = "★".repeat(round + 1) + "☆".repeat(roundCount - round - 1);
      stars.setAttribute("aria-label", `${round + 1} of ${roundCount} stars`);
      feedback.textContent = `You found it! ${option.label}.`;
      say(feedback.textContent);
      next.hidden = false;
      next.focus();
    });
    choices.append(button);
  }
  board.querySelector("#game-title").focus();
}

function showFinish() {
  const parent = game.parent ? games.find(({ id }) => id === game.parent) : undefined;
  const parentHasSubmenu = parent ? visibleSubmenuIds(parent).length > 1 : false;
  const activeSkillHasSubmenu = activeSkill ? visibleSkillGameIds(activeSkill).length > 1 : false;
  const secondaryPill = activeSkill
    ? (activeSkillHasSubmenu ? `<a class="pill" href="#skill-${activeSkill.id}">${activeSkill.title}</a>` : "")
    : (parentHasSubmenu ? `<a class="pill" href="#play-${parent.id}">${visibleTopicLabel(parent)}</a>` : "");
  const homePill = activeSkill
    ? `<a class="pill" href="#skills">All skills</a>`
    : `<a class="pill" href="#games">${parentHasSubmenu ? "All games" : "Pick another game"}</a>`;
  board.innerHTML = `
    <div class="progress-stars" aria-label="3 of 3 stars">★★★</div>
    <img class="finish-mascot" src="./assets/images/${game.rex ? "rex-chomp" : "attizi"}.webp" alt="">
    <h1 id="game-title" tabindex="-1">${game.finishTitle ?? "Great job!"}</h1>
    <p class="finish-copy">${game.finishCopy ?? "You did it!"}</p>
    <div class="round-actions">
      <button class="primary replay-button" type="button"><span aria-hidden="true">▶</span> Play again</button>
      ${secondaryPill}
      ${homePill}
    </div>`;
  board.querySelector(".replay-button").addEventListener("click", () => {
    startGame(game);
    readPrompt();
  });
  board.querySelector("#game-title").focus({ preventScroll: true });
  if (game.rex) {
    playRexVoice("all-done");
  } else if (game.finishClip) {
    playClip(game.finishClip);
  } else {
    say(game.finishCopy ?? "Great job! You did it!");
  }
}

function showSubmenu(entry) {
  leaveRound();
  setPalette(board, entry);
  const mascot = entry.art
    ? `<div class="submenu-mascot submenu-art" aria-hidden="true">${entry.art}</div>`
    : `<img class="submenu-mascot" src="./assets/images/${entry.image}.webp" alt="">`;
  board.innerHTML = `
    <div class="submenu">
      ${mascot}
      <h1 id="game-title" tabindex="-1">${entry.title}</h1>
      <p class="submenu-copy">${entry.submenuPrompt}</p>
      <div class="submenu-choices"></div>
    </div>`;
  const list = board.querySelector(".submenu-choices");
  for (const childId of visibleSubmenuIds(entry)) {
    const child = games.find(({ id }) => id === childId);
    const link = document.createElement("a");
    link.className = "game-card submenu-card";
    link.href = `#play-${child.id}`;
    setPalette(link, child);
    link.innerHTML = `
      ${child.art ?? `<img src="./assets/images/${child.image ?? child.id}.webp" width="82" height="82" alt="">`}
      <span><strong>${child.topic}</strong></span>
      <span class="card-arrow" aria-hidden="true">›</span>`;
    link.addEventListener("click", (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.pushState(null, "", link.href);
      route(true);
    });
    list.append(link);
  }
  board.querySelector("#game-title").focus({ preventScroll: true });
}

function showSkillSubmenu(skill) {
  leaveRound();
  setPalette(board, skill);
  const mascot = skill.art
    ? `<div class="submenu-mascot submenu-art" aria-hidden="true">${skill.art}</div>`
    : `<img class="submenu-mascot" src="./assets/images/${skill.image}.webp" alt="">`;
  board.innerHTML = `
    <div class="submenu">
      ${mascot}
      <h1 id="game-title" tabindex="-1">${skill.title}</h1>
      <p class="submenu-copy">${skill.prompt}</p>
      <div class="submenu-choices"></div>
    </div>`;
  const list = board.querySelector(".submenu-choices");
  const visibleIds = visibleSkillGameIds(skill);
  if (visibleIds.length >= 4) list.dataset.many = "";
  for (const gameId of visibleIds) {
    const child = games.find(({ id }) => id === gameId);
    const parent = child.parent ? games.find(({ id }) => id === child.parent) : undefined;
    const link = document.createElement("a");
    link.className = "game-card submenu-card";
    link.href = `#skill-${skill.id}/${child.id}`;
    setPalette(link, child);
    const art = child.art ?? parent?.art
      ?? `<img src="./assets/images/${parent?.image ?? child.image ?? child.id}.webp" width="82" height="82" alt="">`;
    const title = parent?.title ?? child.title;
    const subtitle = child.topic !== skill.title ? `<small>${child.topic}</small>` : "";
    link.innerHTML = `
      ${art}
      <span><strong>${title}</strong>${subtitle}</span>
      <span class="card-arrow" aria-hidden="true">›</span>`;
    link.addEventListener("click", (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.pushState(null, "", link.href);
      route(true);
    });
    list.append(link);
  }
  board.querySelector("#game-title").focus({ preventScroll: true });
}

function startGame(entry) {
  game = entry;
  answers = shuffled(entry.options).slice(0, roundCount);
  round = 0;
  setPalette(board, entry);
  showRound();
}

function updateInstallButton() {
  installButton.hidden = home.hidden || installed;
}

function route(playOnEntry = false) {
  const skillMatch = location.hash.match(/^#skill-([^/]+)(?:\/(.+))?$/);
  const rawSkill = skillMatch ? skills.find(({ id }) => id === skillMatch[1]) : undefined;
  const skillGames = rawSkill ? visibleSkillGameIds(rawSkill) : [];
  const skill = rawSkill && skillGames.length > 0 ? rawSkill : undefined;
  let entry = skill
    ? (skillMatch[2] && skillGames.includes(skillMatch[2])
      ? games.find(({ id }) => id === skillMatch[2])
      : (!skillMatch[2] && skillGames.length === 1 ? games.find(({ id }) => id === skillGames[0]) : undefined))
    : (!skillMatch ? games.find(({ id }) => location.hash === `#play-${id}`) : undefined);
  if (entry && !isGameVisible(entry)) {
    entry = undefined;
  }
  if (entry?.submenu) {
    const visibleIds = visibleSubmenuIds(entry);
    if (visibleIds.length === 1) {
      entry = games.find(({ id }) => id === visibleIds[0]);
    }
  }
  const parent = entry?.parent ? games.find(({ id }) => id === entry.parent) : undefined;
  const parentHasSubmenu = parent ? visibleSubmenuIds(parent).length > 1 : false;
  const inPlayArea = Boolean(entry || skill);
  const returning = !playArea.hidden && !inPlayArea;
  activeSkill = skill;
  stopSound();
  playArea.hidden = !inPlayArea;
  backButton.hidden = !inPlayArea;
  if (skill && entry && skillGames.length > 1) {
    backHash = `skill-${skill.id}`;
    backButton.innerHTML = `<span aria-hidden="true">←</span> ${skill.title}`;
  } else if (skill) {
    backHash = "skills";
    backButton.innerHTML = `<span aria-hidden="true">←</span> All skills`;
  } else {
    backHash = parentHasSubmenu ? `play-${parent.id}` : "games";
    backButton.innerHTML = `<span aria-hidden="true">←</span> ${parentHasSubmenu ? parent.title : "All games"}`;
  }
  brand.hidden = inPlayArea;
  home.hidden = inPlayArea;
  updateInstallButton();
  if (skill && !entry) {
    showSkillSubmenu(skill);
    window.scrollTo(0, 0);
    return;
  }
  if (entry?.submenu) {
    showSubmenu(entry);
    window.scrollTo(0, 0);
    return;
  }
  if (entry) {
    startGame(entry);
    window.scrollTo(0, 0);
    if (playOnEntry || navigator.userActivation?.hasBeenActive) readPrompt();
    return;
  }
  const nextMode = location.hash === "#skills" ? "skills" : "games";
  if (browseMode !== nextMode || !gameGrid.children.length) {
    browseMode = nextMode;
    renderHomeGrid();
  }
  if (returning) {
    leaveRound();
    if (pendingUpdate) {
      location.reload();
      return;
    }
    (lastGameLink?.isConnected ? lastGameLink : gameGrid.querySelector(".game-card"))?.focus();
  }
}

backButton.addEventListener("click", () => { location.hash = backHash; });
window.addEventListener("hashchange", () => route());
route();

const interactiveSelector = "button:not(:disabled):not([aria-disabled='true']), a[href], summary, input, select, textarea";
const isZoomed = () => (window.visualViewport?.scale ?? 1) > 1.01;
const syncZoomState = () => {
  document.documentElement.classList.toggle("is-zoomed", isZoomed());
};
window.visualViewport?.addEventListener("resize", syncZoomState);
syncZoomState();

let lastTouchEnd = 0;
let lastTouchX = 0;
let lastTouchY = 0;
let multiTouchActive = false;

// Leave pinch gestures unblocked if Safari is already zoomed so the user can pinch back out.
const blockZoomGesture = (event) => {
  if (dialog.open || installDialog.open || isZoomed()) return;
  event.preventDefault();
};

const handleTouchStart = (event) => {
  if (dialog.open || installDialog.open || isZoomed()) return;
  if (event.touches.length > 1) {
    multiTouchActive = true;
    event.preventDefault();
  }
};

const handleTouchMove = (event) => {
  if (dialog.open || installDialog.open || isZoomed()) return;
  if (event.touches.length > 1 || (typeof event.scale === "number" && event.scale !== 1)) {
    multiTouchActive = true;
    event.preventDefault();
  }
};

const handleTouchEnd = (event) => {
  if (dialog.open || installDialog.open) {
    if (event.touches.length === 0) multiTouchActive = false;
    return;
  }
  if (multiTouchActive || event.touches.length > 0) {
    if (!isZoomed()) event.preventDefault();
    if (event.touches.length === 0) multiTouchActive = false;
    lastTouchEnd = 0;
    return;
  }
  if (isZoomed()) return;
  const touch = event.changedTouches[0];
  if (!touch) return;
  const now = performance.now();
  const isRapidTap = now - lastTouchEnd <= 400;
  const isNearLastTap = Math.hypot(touch.clientX - lastTouchX, touch.clientY - lastTouchY) < 80;
  const targetEl = event.target instanceof Element ? event.target : event.target?.parentElement;
  const isInteractive = Boolean(targetEl?.closest(interactiveSelector));
  lastTouchEnd = now;
  lastTouchX = touch.clientX;
  lastTouchY = touch.clientY;
  if (isRapidTap && (isNearLastTap || !isInteractive)) {
    event.preventDefault();
  }
};

const handleTouchCancel = (event) => {
  if (event.touches.length === 0) multiTouchActive = false;
};

document.addEventListener("gesturestart", blockZoomGesture, { capture: true, passive: false });
document.addEventListener("gesturechange", blockZoomGesture, { capture: true, passive: false });
document.addEventListener("gestureend", blockZoomGesture, { capture: true, passive: false });
document.addEventListener("touchstart", handleTouchStart, { capture: true, passive: false });
document.addEventListener("touchmove", handleTouchMove, { capture: true, passive: false });
document.addEventListener("touchend", handleTouchEnd, { capture: true, passive: false });
document.addEventListener("touchcancel", handleTouchCancel, { capture: true, passive: true });
document.addEventListener("dblclick", blockZoomGesture, { capture: true, passive: false });

const updateCheck = document.querySelector("#update-check");
const checkUpdatesButton = document.querySelector("#check-updates");
const updateStatus = document.querySelector("#update-status");
const learningGoalsList = document.querySelector("#learning-goals-list");
const showAllGoalsButton = document.querySelector("#show-all-goals");
const learningGoalsStatus = document.querySelector("#learning-goals-status");
const goalControls = new Map();

function updateLearningGoals() {
  const visibleCount = learningGoals.length - hiddenGoals.size;
  showAllGoalsButton.hidden = hiddenGoals.size === 0;
  learningGoalsStatus.textContent = visibleCount === 1
    ? "At least one learning goal stays on."
    : (hiddenGoals.size > 0 ? `Showing ${visibleCount} of ${learningGoals.length} learning goals.` : "");
  for (const goal of learningGoals) {
    const control = goalControls.get(goal.id);
    if (!control) continue;
    const checked = isGoalVisible(goal.id);
    control.input.checked = checked;
    control.input.disabled = checked && visibleCount === 1;
    control.label.dataset.hidden = checked ? "false" : "true";
  }
}

for (const goal of learningGoals) {
  const label = document.createElement("label");
  label.className = "goal-toggle";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.addEventListener("change", () => {
    if (input.checked) {
      hiddenGoals.delete(goal.id);
    } else if (learningGoals.length - hiddenGoals.size > 1) {
      hiddenGoals.add(goal.id);
    }
    saveHiddenGoals();
    updateLearningGoals();
    renderHomeGrid();
  });
  const text = document.createElement("span");
  text.textContent = goal.title;
  label.append(input, text);
  learningGoalsList.append(label);
  goalControls.set(goal.id, { label, input });
}

showAllGoalsButton.addEventListener("click", () => {
  hiddenGoals.clear();
  saveHiddenGoals();
  updateLearningGoals();
  renderHomeGrid();
});

document.querySelector("#grownups").addEventListener("click", () => {
  updateStatus.textContent = "";
  updateLearningGoals();
  dialog.showModal();
});
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  updateInstallButton();
});
installButton.addEventListener("click", async () => {
  if (!installPrompt) {
    installDialog.showModal();
    return;
  }
  const pendingPrompt = installPrompt;
  installPrompt = undefined;
  updateInstallButton();
  await pendingPrompt.prompt();
});
window.addEventListener("appinstalled", () => {
  installed = true;
  updateInstallButton();
});

if (!nativeApp && "serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloading) return;
    if (!playArea.hidden) {
      pendingUpdate = true;
      return;
    }
    reloading = true;
    location.reload();
  });
  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((registration) => {
    updateCheck.hidden = false;
    checkUpdatesButton.addEventListener("click", async () => {
      checkUpdatesButton.disabled = true;
      updateStatus.textContent = "Checking for updates…";
      try {
        await registration.update();
        const worker = registration.installing ?? registration.waiting;
        if (!worker) {
          updateStatus.textContent = "You’re up to date!";
          checkUpdatesButton.disabled = false;
          return;
        }
        updateStatus.textContent = "Downloading update…";
        worker.addEventListener("statechange", () => {
          if (worker.state === "redundant") {
            updateStatus.textContent = "Couldn’t finish the update. Try again when online.";
            checkUpdatesButton.disabled = false;
          } else if (worker.state === "activated") {
            updateStatus.textContent = "Update ready! Reloading…";
            if (!hadController && !reloading) {
              reloading = true;
              location.reload();
            }
          }
        });
      } catch {
        updateStatus.textContent = "Connect to the internet to check for updates.";
        checkUpdatesButton.disabled = false;
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        registration.update().catch(() => {});
      }
    });
  }).catch((error) => {
    console.error("Attizi could not set up offline play.", error);
  });
}
