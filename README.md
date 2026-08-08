This project is for people who don't really want to read 50 manuals and then check dimensions 150 times before they can decide on a project. It's like a PCPartPicker but for engineers.

The first things I will want to add is probably LED/Lamps, as they are an easy thing and have specific temperatures, needed voltage, etc. So I therefore think it is a great starting point.

As for the data model/how things will be, I'd think of it like this:

**Two paths**
*First:*

User opens the website
Presses new project/or opens existing project saved in browser
Then presses add component, you pick type of component (would be like: motor, motor driver, etc)
Then you get a place to search for components using: keywords, dimensions, inner/outer dimensions (if applicable)
The user selects one of them
If the user already has another component or more, the website will check compatability. But only for logical stuff, you don't need to check compatability between a motor driver and a led lamp. But you might still need to calculate them into the energy total.
Then the user can get a list of where to buy them at the bottom or bottom right.

*Second:*

User opens website
Searches for a component directly
Either picks to just take the link, or to create a project with it (there will be a Add to project button, and you can select existing, or create new, kind of like spotify songs adding to playlists)
Then its the same as the first