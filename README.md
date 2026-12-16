# Sliding sidebar with HTML and CSS

[Open the demo](https://sidebar-menu-panel.apoorvdarshan.com/) and select **☰** in the top left to slide a translucent menu over the photograph. Select **×** to close it. A single checkbox controls both actions, so the menu works with JavaScript disabled.

![Preview of the photography sidebar and its navigation links](https://github.com/user-attachments/assets/73b8c609-8faa-4041-8e8a-19059c46036a)

## Try it locally

```sh
git clone https://github.com/apoorvdarshan/sidebar-menu-panel.git
cd sidebar-menu-panel
```

Open [index.html](index.html) in a browser. No build step is required. Keep an internet connection for the Font Awesome icons and the Poppins font. The menu and social links point to `#` so you can fill in your own destinations.

## How the slide works

Both icons sit inside labels with `for="check"`. Clicking either label toggles the hidden checkbox. In [style.css](style.css), the panel starts at `left: -300px`, exactly one panel width offscreen. This rule slides it into view over 0.3 seconds:

```css
#check:checked ~ .sidebar_menu {
  left: 0;
}
```

The `~` selector matches a later sibling. If you move the menu in [index.html](index.html), keep it after the checkbox and inside the same parent. Two more rules use the same checkbox state to swap the visible icons.

The only JavaScript, [visits.js](visits.js), displays the visitor count at the bottom of the hosted demo. It skips local files and localhost.

## Contact

[LinkedIn](https://www.linkedin.com/in/apoorvdarshan/) · [X / Twitter](https://x.com/apoorvdarshan) · [Email](mailto:ad13dtu@gmail.com)
