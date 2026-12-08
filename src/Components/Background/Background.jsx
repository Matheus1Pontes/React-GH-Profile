function Background() {

    function setColor(input) {
        // estimates how light the chosen color is
        const lightness = getLightnessFromHex(input.value);
        
        // updates the css used for the page background
        document.body.style.setProperty('--page', input.value);

        // use dark text on light backgrounds and white text on dark backgrounds
        document.body.style.setProperty('--text', lightness > 60 ? 'black' : 'white');
    }


    // converts a hex color into an approximate brightness %
    function getLightnessFromHex(hex) {

        // removes #, so the color can be split into red, green and blue
        hex = hex.replace(/^#/, '');

        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);

        // combine the 3, giving green the most weight
        const brightness = (0.216 * r + 0.7152 * g + 0.0722 * b) / 255;

        // returns a % rounded to 2 decimal places
        return +(brightness * 100).toFixed(2);
    }

    return (
        <>
            <label htmlFor='base-color-input'>Background:
                <input type="color" id="base-color-input" onInput={(e) => setColor(e.target)} />
            </label>
        </>
    );
}

export default Background;