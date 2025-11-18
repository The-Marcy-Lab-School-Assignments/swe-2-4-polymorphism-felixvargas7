# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Examine this code:

```js
class Shape {
  constructor(type) {
    this.type = type;
  }
  getArea() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super('circle');
    this.radius = radius;
  }
  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(side) {
    super('square');
    this.side = side;
  }
  getArea() {
    return this.side ** 2;
  }
}

const shapes = [new Circle(5), new Square(4), new Circle(3)];
const totalArea = shapes.reduce((sum, shape) => sum + shape.getArea(), 0);
```

Explain how this code demonstrates **polymorphism**. Why can we call `getArea()` on each shape without checking what type of shape it is?

## Response 1

The code above demonstrates the user of **polymorphism** because it shows that while different objects may implement methods differently, sharing these methods allows them to treated the same. Specifically, we see that in the `Shape` class, the method `getArea()` is set to return 0. The classes below `Shape`, `Circle` and `Square`, both use **inheritance** to from the `Shape` class to inherit `getArea()`. `Circle` uses `getArea()` and modifies it by having it return `Math.PI * this.radius ** 2`, and `Square` uses `getArea()`, modifying it to return `this.side ** 2`. We can called `getArea()` on each shape without checking what type of shape it is because polymorphism enables us to treat the method as the same since it is shared, despite implementing that shared method in different ways depending on which shape type it is in.

## Prompt 2

Look at this code:

```js
// OLD CODE: class Media {
//   constructor(title) {
//     this.title = title;
//   }
//   play() { 
//     return `Playing media: ${this.title}`; 
//   }
// }

// class Song {
//   constructor(title, artist) {
//     this.title = title;
//     this.artist = artist;
//   }
//   playSong() {
//     return `♪ Playing "${this.title}" by ${this.artist}`;
//   }
// }

// class Podcast {
//   constructor(title, host) {
//     this.title = title;
//     this.host = host;
//   }
//   playPodcast() {
//     return `🎙️ Playing podcast "${this.title}" hosted by ${this.host}`;
//   }
// }

// const playlist = [
//   new Song("Thriller", "Michael Jackson"),
//   new Podcast("CodeNewbie", "Saron Yitbarek"),
//   new Media("voice-memo.mp3")
// ];

// playlist.forEach(item => {
//   if (item instanceof Song) {
//     console.log(item.playSong());
//   } else if (item instanceof Podcast) {
//     console.log(item.playPodcast());
//   } else {
//     console.log(item.play());
//   }
// });

// NEW CODE:

class Media {
  constructor(title) {
    this.title = title;
  }
  play() { 
    return `Playing media: ${this.title}`; 
  }
}

class Song extends Media {
  constructor(title, artist) {
    super(title);
    this.artist = artist;
  }
  play() {
    return `♪ Playing "${this.title}" by ${this.artist}`;
  }
}

class Podcast extends Media {
  constructor(title, host) {
    super(title);
    this.host = host;
  }
  play() {
    return `🎙️ Playing podcast "${this.title}" hosted by ${this.host}`;
  }
}

const playlist = [
  new Song("Thriller", "Michael Jackson"),
  new Podcast("CodeNewbie", "Saron Yitbarek"),
  new Media("voice-memo.mp3")
];

playlist.forEach(item => {
  console.log(item.play());
});
```

This code works, but it has some problems. Answer the following:

1. Rewrite the `Song` and `Podcast` classes to use inheritance and polymorphism. What changes would you make?
2. After your changes, rewrite the `playlist.forEach()` loop. How does polymorphism simplify this code?
3. Explain what would happen if you wanted to add a new `Video` class. Compare how much work it would take with the original code versus your improved version.

## Response 2

1. In order to have `Song` and `Podcast` classes utilize inheritance and polymorphism, you need first need to have them reference the same properties and methods from the `Music` class. This would mean using the `extends` syntax in order to inherit these properties and methods from `Music` to `Song` and `Podcast`. This is because both `Song` and `Podcast` share the `title` parameter, which `Music` already creates and has access to. Additionally you would need a `super` keyword in order to invoke the superclass `constructor()`, which would allow `Song` and `Podcast` to use the `title` parameter. To implement polymorphism. you would have to have both classes `Song` and `Podcast` reference the same method that is in class `Music`, `play`. Once each class uses the `play` method, each class can change it's usage to a elicit a specific behavior, while still being able to treat them all the same, due to their shared origin in `Music`.

2. For the changes applied to `playlist.forEach()` loop, polymorphism would allow us to delete all the `instanceof` checks and replace them with **one single method call**. This is because each item would share the method `play()`.

3. If we wanted to add a new `Video` class, the amount of work would vary between the original and modified code. For the old code, we would need to create a class `Video` essentially from scratch, without any shared methods or parameters. This not only means that we'd have to write more code in general and use more memory, but also use `instanceof` checks when creating an `instance` for `Video`. Using the new code, we are able to use **inheritance** to pass on parameters and methods, while also utilizing **polymorphism** to use these methods different depending on each class, but still allowing them to be treated the same due to their shared use.