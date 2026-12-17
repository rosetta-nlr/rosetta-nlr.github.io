const cases = [
  {
    "id": "inat_rn50_0053",
    "name": "Lizard",
    "title": "Does a crest change the prediction?",
    "specialist": "ResNet-50",
    "labels": [
      "Green Crested Lizard",
      "Common Green Forest Lizard"
    ],
    "p": [
      0.5416,
      0.3236
    ],
    "excerpt": "It has a prominent, continuous, spiky crest along its neck and back",
    "position": 36
  },
  {
    "id": "inat_vit_0176",
    "name": "Treefrog",
    "title": "What does a red marking change?",
    "specialist": "ViT-S",
    "labels": [
      "Eastern Dwarf Treefrog",
      "Red-eyed Treefrog"
    ],
    "p": [
      0.7328,
      0.6254
    ],
    "excerpt": null,
    "position": 41
  },
  {
    "id": "inat_rn50_0050",
    "name": "Skink",
    "title": "Does a blue stripe change the label?",
    "specialist": "ResNet-50",
    "labels": [
      "Common Five-lined Skink",
      "Common Five-lined Skink"
    ],
    "p": [
      0.7238,
      0.4329
    ],
    "excerpt": "It has a distinct, vibrant blue-green stripe along its side",
    "position": 46
  },
  {
    "id": "inat_vit_0062",
    "name": "Turtle",
    "title": "What if the shell turns orange?",
    "specialist": "ViT-S",
    "labels": [
      "Western Pond Turtle",
      "Common Tortoise"
    ],
    "p": [
      0.7737,
      0.601
    ],
    "excerpt": "It has distinct yellow-orange circular marking on the carapace (shell)",
    "position": 40
  },
  {
    "id": "inat_rn50_0157",
    "name": "Salamander",
    "title": "Can the reader pick out a stripe?",
    "specialist": "ResNet-50",
    "labels": [
      "Allegheny Mountain Dusky Salamander",
      "Southern Two-lined Salamander"
    ],
    "p": [
      0.6598,
      0.5783
    ],
    "excerpt": "It has a distinct yellowish stripe along its side",
    "position": 34
  },
  {
    "id": "inat_rn50_0007",
    "name": "Shell",
    "title": "Do new shell markings matter?",
    "specialist": "ResNet-50",
    "labels": [
      "Hilaire’s Side-necked Turtle",
      "Hilaire’s Side-necked Turtle"
    ],
    "p": [
      0.6026,
      0.2676
    ],
    "excerpt": "It has distinct, black, line-like markings forming a border around the carapace",
    "position": 48
  }
];
// Table 1, in paper order. Four interfaces per group, three metrics per reader.
const results = [
 [
  [
   5.0,
   31.3,
   36.8,
   4.0,
   38.8,
   37.4
  ],
  [
   74.0,
   4.5,
   25.5,
   74.0,
   3.0,
   25.5
  ],
  [
   58.0,
   16.7,
   22.5,
   51.0,
   18.2,
   31.4
  ],
  [
   71.0,
   42.4,
   13.8,
   66.0,
   37.9,
   19.0
  ]
 ],
 [
  [
   10.0,
   29.7,
   37.1,
   5.0,
   31.7,
   25.5
  ],
  [
   68.0,
   6.9,
   29.4,
   68.0,
   6.2,
   29.4
  ],
  [
   68.0,
   23.4,
   19.2,
   66.0,
   30.3,
   20.6
  ],
  [
   72.0,
   35.2,
   15.1,
   71.0,
   28.3,
   16.1
  ]
 ],
 [
  [
   9.0,
   18.6,
   12.0,
   3.0,
   5.7,
   4.7
  ],
  [
   67.0,
   7.4,
   23.7,
   67.0,
   5.5,
   23.7
  ],
  [
   54.0,
   54.6,
   24.5,
   53.0,
   53.8,
   23.0
  ],
  [
   65.0,
   66.9,
   12.3,
   65.0,
   62.0,
   13.2
  ]
 ],
 [
  [
   5.0,
   18.0,
   14.0,
   3.0,
   7.0,
   6.0
  ],
  [
   50.0,
   6.1,
   39.7,
   50.0,
   5.4,
   39.7
  ],
  [
   52.0,
   36.1,
   27.0,
   53.0,
   39.3,
   27.2
  ],
  [
   70.0,
   63.9,
   12.2,
   70.0,
   60.9,
   12.5
  ]
 ],
 [
  [
   7.0,
   12.0,
   16.0,
   17.0,
   11.8,
   9.8
  ],
  [
   50.0,
   40.8,
   51.0,
   50.0,
   35.6,
   51.0
  ],
  [
   89.0,
   73.5,
   12.5,
   87.0,
   71.7,
   11.0
  ],
  [
   91.0,
   87.0,
   10.8,
   90.0,
   75.9,
   10.0
  ]
 ],
 [
  [
   10.0,
   10.4,
   13.2,
   24.0,
   13.3,
   12.8
  ],
  [
   50.0,
   54.5,
   0.0,
   50.0,
   49.9,
   0.0
  ],
  [
   87.0,
   71.9,
   16.8,
   89.0,
   68.1,
   7.8
  ],
  [
   92.0,
   82.3,
   6.8,
   90.0,
   67.0,
   12.5
  ]
 ]
];
