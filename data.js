var APP_DATA = {
  "scenes": [
    {
      "id": "0-areal-view",
      "name": "Areal View",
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
          "yaw": 0.8843801556419724,
          "pitch": 0.3254082256554156,
          "rotation": 0,
          "target": "1-restaurant-front"
        },
        {
          "yaw": 0.04227288681807728,
          "pitch": 0.5550107845610661,
          "rotation": 0,
          "target": "2-pathway-intersection"
        },
        {
          "yaw": -1.8229590969376268,
          "pitch": 0.4743826958027064,
          "rotation": 0,
          "target": "4-pool-front"
        },
        {
          "yaw": -2.241193109898436,
          "pitch": 0.3349358695743021,
          "rotation": 0,
          "target": "5-futsal-front"
        },
        {
          "yaw": -1.208130076943954,
          "pitch": 0.5007313442660895,
          "rotation": 0,
          "target": "3-pathway-intersection-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-restaurant-front",
      "name": "Restaurant Front",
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
          "yaw": -1.5571953731254737,
          "pitch": -0.010489688585524348,
          "rotation": 12.566370614359176,
          "target": "2-pathway-intersection"
        },
        {
          "yaw": -2.584388372958184,
          "pitch": -0.4489712953633216,
          "rotation": 0,
          "target": "0-areal-view"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-pathway-intersection",
      "name": "Pathway Intersection",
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
          "yaw": -2.0009604307965727,
          "pitch": -0.018303547711836288,
          "rotation": 0,
          "target": "3-pathway-intersection-2"
        },
        {
          "yaw": 1.3259024998314715,
          "pitch": 0.026360863137519175,
          "rotation": 0,
          "target": "1-restaurant-front"
        },
        {
          "yaw": -3.054281994137085,
          "pitch": -0.6157279340722681,
          "rotation": 0,
          "target": "0-areal-view"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-pathway-intersection-2",
      "name": "Pathway Intersection 2",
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
          "yaw": 3.0913811014702475,
          "pitch": 0.00653079462526307,
          "rotation": 0,
          "target": "4-pool-front"
        },
        {
          "yaw": 1.1273684488735043,
          "pitch": 0.02330792140115534,
          "rotation": 0,
          "target": "2-pathway-intersection"
        },
        {
          "yaw": 2.1332565866504263,
          "pitch": -0.29875507126997825,
          "rotation": 0,
          "target": "0-areal-view"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-pool-front",
      "name": "Pool Front",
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
          "yaw": 0.15978192046082462,
          "pitch": -0.04449516703458478,
          "rotation": 0,
          "target": "3-pathway-intersection-2"
        },
        {
          "yaw": 1.1984360244740628,
          "pitch": -0.4357531494194298,
          "rotation": 0,
          "target": "0-areal-view"
        },
        {
          "yaw": -2.9245647503539196,
          "pitch": 0.040738073691500176,
          "rotation": 0,
          "target": "5-futsal-front"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-futsal-front",
      "name": "Futsal Front",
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
          "yaw": 0.7244757397394412,
          "pitch": -0.3177425755745169,
          "rotation": 0,
          "target": "0-areal-view"
        },
        {
          "yaw": 0.39401169841694106,
          "pitch": 0.027236678354590538,
          "rotation": 0,
          "target": "4-pool-front"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
