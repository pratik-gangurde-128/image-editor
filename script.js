let filters = {
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    contrast: {
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    saturation: {
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    hueRotation: {
        value:0,
        min:0,
        max:360,
        unit:"deg",
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px",
    },
    grayscale: {
        value:0,
        min:0,
        max:20,
        unit:"%",
    },
    sepia: {
        value:0,
        min:0,
        max:20,
        unit:"%",
    },
    opacity: {
        value:100,
        min:0,
        max:20,
        unit:"%",
    },
    invert:{
        value:0,
        min:0,
        max:20,
        unit:"%",
    },
}

const imageCanvas = document.querySelector("#image-canvas")
const imgInput = document.querySelector("#image-input")
const canvasCtx = imageCanvas.getContext("2d")
const resetButton = document.querySelector("#reset-btn")
const downloadButton = document.querySelector("#download-btn")
const presetsContainer = document.querySelector(".presets")
let file = null
let image = null

const filtersContainer = document.querySelector(".filters")

function createFilterElement(name,unit="%",value,min,max){
    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.type = "range"
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerText = name

    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener("input",(event)=>{
        filters[name].value = input.value
        applyFilters()
    })

    return div
}


function createFilters(){
    Object.keys(filters).forEach(key =>{
    const filterElement = createFilterElement(key , filters[key].unit , filters[key].value,filters[key].min ,filters[key].max)
    filtersContainer.appendChild(filterElement);
    })
}

createFilters()



imgInput.addEventListener("change",(event)=>{
    const file = event.target.files[0]   // Selecting First File
    
    const imagePlaceholder = document.querySelector(".placeholder")
    imageCanvas.style.display = "block"
    imagePlaceholder.style.display = "none"
    const img = new Image();
    img.src = URL.createObjectURL(file)

    img.onload = () =>{
        image = img
        imageCanvas.width = img.width
        imageCanvas.height = img.height
        canvasCtx.drawImage(img,0,0)
    }
})

function applyFilters(){
    canvasCtx.clearRect(0 , 0 , imageCanvas.width , imageCanvas.height)
    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    `.trim()
    canvasCtx.drawImage(image , 0 , 0)
}

resetButton.addEventListener("click",()=>{
    filters = {
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    contrast: {
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    saturation: {
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    hueRotation: {
        value:0,
        min:0,
        max:360,
        unit:"deg",
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px",
    },
    grayscale: {
        value:0,
        min:0,
        max:20,
        unit:"%",
    },
    sepia: {
        value:0,
        min:0,
        max:20,
        unit:"%",
    },
    opacity: {
        value:100,
        min:0,
        max:20,
        unit:"%",
    },
    invert:{
        value:0,
        min:0,
        max:20,
        unit:"%",
    },
    }
    applyFilters()
    filtersContainer.innerHTML = " "
    createFilters()
})

downloadButton.addEventListener("click",()=>{
        const link = document.createElement("a")
        link.download = "edited-image.png"
        link.href = imageCanvas.toDataURL()
        link.click()
})


// I am working on a project which is browers based image editor and these are the filters attribute
// i want you generate some presets like drama , vintage , oldschool , and many more make output in js

const presets = {
  normal: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  drama: {
    brightness: 95,
    contrast: 160,
    saturation: 120,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 5,
    opacity: 100,
    invert: 0,
  },

  vintage: {
    brightness: 110,
    contrast: 85,
    saturation: 80,
    hueRotation: 10,
    blur: 0.5,
    grayscale: 10,
    sepia: 15,
    opacity: 100,
    invert: 0,
  },

  oldSchool: {
    brightness: 105,
    contrast: 90,
    saturation: 70,
    hueRotation: 15,
    blur: 1,
    grayscale: 15,
    sepia: 20,
    opacity: 100,
    invert: 0,
  },

  noir: {
    brightness: 100,
    contrast: 180,
    saturation: 0,
    hueRotation: 0,
    blur: 0,
    grayscale: 20,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  cinematic: {
    brightness: 95,
    contrast: 140,
    saturation: 85,
    hueRotation: 190,
    blur: 0,
    grayscale: 0,
    sepia: 5,
    opacity: 100,
    invert: 0,
  },

  warm: {
    brightness: 108,
    contrast: 105,
    saturation: 120,
    hueRotation: 15,
    blur: 0,
    grayscale: 0,
    sepia: 10,
    opacity: 100,
    invert: 0,
  },

  cool: {
    brightness: 100,
    contrast: 110,
    saturation: 115,
    hueRotation: 180,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  sunset: {
    brightness: 110,
    contrast: 120,
    saturation: 140,
    hueRotation: 25,
    blur: 0,
    grayscale: 0,
    sepia: 12,
    opacity: 100,
    invert: 0,
  },

  faded: {
    brightness: 115,
    contrast: 75,
    saturation: 80,
    hueRotation: 0,
    blur: 0,
    grayscale: 5,
    sepia: 5,
    opacity: 90,
    invert: 0,
  },

  moody: {
    brightness: 80,
    contrast: 145,
    saturation: 75,
    hueRotation: 200,
    blur: 0,
    grayscale: 5,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  vibrant: {
    brightness: 105,
    contrast: 115,
    saturation: 180,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  retro: {
    brightness: 110,
    contrast: 95,
    saturation: 85,
    hueRotation: 20,
    blur: 0.5,
    grayscale: 8,
    sepia: 15,
    opacity: 100,
    invert: 0,
  },

  dreamy: {
    brightness: 120,
    contrast: 85,
    saturation: 120,
    hueRotation: 0,
    blur: 3,
    grayscale: 0,
    sepia: 5,
    opacity: 95,
    invert: 0,
  },

  matte: {
    brightness: 110,
    contrast: 80,
    saturation: 90,
    hueRotation: 0,
    blur: 0,
    grayscale: 3,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  summer: {
    brightness: 115,
    contrast: 110,
    saturation: 140,
    hueRotation: 20,
    blur: 0,
    grayscale: 0,
    sepia: 5,
    opacity: 100,
    invert: 0,
  },

  winter: {
    brightness: 105,
    contrast: 115,
    saturation: 90,
    hueRotation: 200,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  horror: {
    brightness: 70,
    contrast: 170,
    saturation: 50,
    hueRotation: 120,
    blur: 0,
    grayscale: 10,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  cyberpunk: {
    brightness: 110,
    contrast: 150,
    saturation: 180,
    hueRotation: 270,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  neon: {
    brightness: 120,
    contrast: 140,
    saturation: 200,
    hueRotation: 300,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  sketch: {
    brightness: 120,
    contrast: 200,
    saturation: 0,
    hueRotation: 0,
    blur: 0,
    grayscale: 20,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  ghost: {
    brightness: 130,
    contrast: 80,
    saturation: 30,
    hueRotation: 180,
    blur: 2,
    grayscale: 10,
    sepia: 0,
    opacity: 85,
    invert: 0,
  },

  solarized: {
    brightness: 120,
    contrast: 130,
    saturation: 140,
    hueRotation: 90,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 15,
  },

  antique: {
    brightness: 110,
    contrast: 90,
    saturation: 70,
    hueRotation: 15,
    blur: 0,
    grayscale: 10,
    sepia: 18,
    opacity: 100,
    invert: 0,
  }
};

Object.keys(presets).forEach(presetName =>{
    const presetButton = document.createElement("button")
    presetButton.classList.add("btn")
    presetButton.innerText = presetName
    presetsContainer.appendChild(presetButton)

    presetButton.addEventListener("click",()=>{
        const preset = presets[presetName]
        Object.keys(preset).forEach(filterName =>{
            filters[filterName].value = preset[filterName]
        })
        applyFilters()
        filtersContainer.innerHTML = " "
        createFilters()
    })
})