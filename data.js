var APP_DATA = {
  "scenes": [
    {
      "id": "0-entrada",
      "name": "ENTRADA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.046795350258253876,
        "pitch": 0.07981086041006336,
        "fov": 1.2809123973965084
      },
      "linkHotspots": [
        {
          "yaw": -0.5218534839742315,
          "pitch": 0.4980008750041627,
          "rotation": 0,
          "target": "2-cocina"
        },
        {
          "yaw": 0.12479903847745888,
          "pitch": 0.41151089805076424,
          "rotation": 0,
          "target": "1-sala"
        },
        {
          "yaw": 0.7268867547037239,
          "pitch": 0.3687973677325438,
          "rotation": 0,
          "target": "3-pasillo"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-sala",
      "name": "SALA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.8684049679171704,
          "pitch": 0.49431945289061296,
          "rotation": 0,
          "target": "2-cocina"
        },
        {
          "yaw": -1.3222165981951566,
          "pitch": 0.33681232169988995,
          "rotation": 0,
          "target": "0-entrada"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-cocina",
      "name": "COCINA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.6649474066690928,
        "pitch": 0.32454680792936585,
        "fov": 1.2809123973965084
      },
      "linkHotspots": [
        {
          "yaw": -3.1409598863216175,
          "pitch": 0.5570022391109006,
          "rotation": 0,
          "target": "1-sala"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-pasillo",
      "name": "PASILLO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.04919763838569757,
          "pitch": 0.4683810769436558,
          "rotation": 0,
          "target": "7-habitacin"
        },
        {
          "yaw": -0.500923696307769,
          "pitch": 0.4696813483072688,
          "rotation": 0,
          "target": "5-estudio-1"
        },
        {
          "yaw": -0.20387316472008266,
          "pitch": 0.4046155643665408,
          "rotation": 0,
          "target": "6-estudio-2"
        },
        {
          "yaw": 3.1123080389923503,
          "pitch": 0.5580862883564883,
          "rotation": 0,
          "target": "1-sala"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-bao-social",
      "name": "BAÑO SOCIAL",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "5-estudio-1",
      "name": "ESTUDIO 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.5235672010208532,
          "pitch": 0.6903317207360562,
          "rotation": 0,
          "target": "3-pasillo"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-estudio-2",
      "name": "ESTUDIO 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.7894920123234481,
          "pitch": 0.6995367074246879,
          "rotation": 0,
          "target": "3-pasillo"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-habitacin",
      "name": "HABITACIÓN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.815785023468079,
          "pitch": 0.38776116864585575,
          "rotation": 0,
          "target": "8-360-3"
        },
        {
          "yaw": 1.6251216099241788,
          "pitch": 0.6433994337007185,
          "rotation": 0,
          "target": "3-pasillo"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-360-3",
      "name": "360 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.7194171247981167,
          "pitch": 0.8476005680816083,
          "rotation": 0,
          "target": "7-habitacin"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "apto 1410",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
