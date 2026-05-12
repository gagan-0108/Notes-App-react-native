Build a simple and clean Notes App UI using React Native with Expo.

The goal of this assignment is to practice:

React Native core components
layout building
responsive mobile UI design
dark/light theme handling
input handling
clean styling practices
You are required to create 2 separate views/screens UI for the Notes App. You do not need to implement actual navigation between screens.

View 1 – Notes Listing Screen
Create a screen that displays all notes in a scrollable list.

Requirements
Display notes using FlatList
Each note card should contain:
Note title
Short preview/content snippet
Date or timestamp
Add a TextInput to search/filter notes
Each note card should be wrapped inside Pressable
Add a toggle/switch for:
Dark mode
Light mode
Focus
This screen should feel like a real notes application with:

proper spacing
readable typography
structured card layouts
clean visual hierarchy
View 2 – Note Editor Screen
Create a screen for creating/editing a note.

Requirements
TextInput for note title
Multiline TextInput for note content/body
Use KeyboardAvoidingView
Keyboard should not overlap input fields
Add an ImageBackground in the header section
Add:
Save button
Back button
Buttons should be created using Pressable
Focus
This screen should feel comfortable for writing long-form notes and should maintain proper spacing when the keyboard opens.

Requirements
The following requirements are mandatory:

Theme Handling
Use:

useColorScheme()
for automatic dark/light mode detection.

Your UI should adapt properly for both themes.

Responsive Layout
Use:

useWindowDimensions()
to handle responsive layouts for:

phones
tablets
different screen sizes
Styling Rules
All styles must be written using:

StyleSheet.create()
You must also use at least one of:

StyleSheet.compose()
or

StyleSheet.flatten()
Expectations
Use proper React Native core components
Keep components structured and readable
Avoid unnecessary inline styles
Maintain consistent spacing, alignment, and typography
UI quality is very important for this assignment
Well-designed and polished interfaces will be prioritized during evaluation.

Submission Instructions
Public GitHub repository link
Short demo video link
Mention the components and hooks used
Mention any additional improvements or UI enhancements added
Evaluation Parameters
Overall UI quality and polish
Layout consistency and spacing
Proper use of React Native core components
Correct usage of:
FlatList
TextInput
Pressable
Switch
KeyboardAvoidingView
ImageBackground
Dark/light theme implementation
Responsive layouts using useWindowDimensions
Clean styling using StyleSheet.create()
Code readability and component structure
Overall user experience and presentation quality