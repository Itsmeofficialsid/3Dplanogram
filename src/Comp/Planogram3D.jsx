import React, { useRef, useEffect, useState, useMemo, useCallback } from 'react';
import * as THREE from 'three';

// Sample JSON data
const sampleData = {
  "planogram_id": "classifier_v1",
  "total_shelves": 4,
  "total_bottles": 110,
  "shelves": [
    {
      "shelf_number": 1,
      "item_count": 24,
      "items": [
        {
          "brand": "Mount_Gay",
          "confidence": 0.6848000000000001,
          "position": 1,
          "box": [
            0,
            201,
            124,
            686
          ],
          "corrected": true,
          "method": "neighbor(4)",
          "crop_path": "detected_crops\\Shelf_1_Pos_01.jpg"
        },
        {
          "brand": "Tropical_punch",
          "confidence": 0.398,
          "position": 2,
          "box": [
            88,
            193,
            297,
            695
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_02.jpg"
        },
        {
          "brand": "Mount_Gay",
          "confidence": 0.856,
          "position": 3,
          "box": [
            585,
            242,
            751,
            704
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_03.jpg"
        },
        {
          "brand": "Mount_Gay",
          "confidence": 0.908,
          "position": 4,
          "box": [
            729,
            244,
            906,
            709
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_04.jpg"
        },
        {
          "brand": "Mount_Gay",
          "confidence": 0.945,
          "position": 5,
          "box": [
            880,
            214,
            1058,
            713
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_05.jpg"
        },
        {
          "brand": "Mount_Gay",
          "confidence": 0.935,
          "position": 6,
          "box": [
            1052,
            223,
            1236,
            721
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_06.jpg"
        },
        {
          "brand": "Mount_Gay",
          "confidence": 0.862,
          "position": 7,
          "box": [
            1237,
            188,
            1465,
            725
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_07.jpg"
        },
        {
          "brand": "Mount_Gay",
          "confidence": 0.914,
          "position": 8,
          "box": [
            1458,
            314,
            1605,
            729
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_08.jpg"
        },
        {
          "brand": "Havana_Club",
          "confidence": 0.936,
          "position": 9,
          "box": [
            1777,
            282,
            1923,
            737
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_09.jpg"
        },
        {
          "brand": "Havana_Club",
          "confidence": 0.928,
          "position": 10,
          "box": [
            1895,
            283,
            2039,
            742
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_10.jpg"
        },
        {
          "brand": "Havana_Club",
          "confidence": 0.957,
          "position": 11,
          "box": [
            2013,
            284,
            2155,
            741
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_11.jpg"
        },
        {
          "brand": "Havana_Club",
          "confidence": 0.949,
          "position": 12,
          "box": [
            2121,
            297,
            2266,
            744
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_12.jpg"
        },
        {
          "brand": "Havana_Club",
          "confidence": 0.912,
          "position": 13,
          "box": [
            2235,
            289,
            2378,
            747
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_13.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.637,
          "position": 14,
          "box": [
            2353,
            375,
            2534,
            754
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_14.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.442,
          "position": 15,
          "box": [
            2513,
            397,
            2695,
            758
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_15.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.5096,
          "position": 16,
          "box": [
            2675,
            397,
            2825,
            767
          ],
          "corrected": true,
          "method": "neighbor(7)",
          "crop_path": "detected_crops\\Shelf_1_Pos_16.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.961,
          "position": 17,
          "box": [
            2815,
            377,
            2980,
            778
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_17.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.941,
          "position": 18,
          "box": [
            2964,
            327,
            3147,
            774
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_18.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.822,
          "position": 19,
          "box": [
            3119,
            346,
            3299,
            781
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_19.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.89,
          "position": 20,
          "box": [
            3273,
            315,
            3472,
            782
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_20.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.856,
          "position": 21,
          "box": [
            3432,
            393,
            3611,
            789
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_21.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.895,
          "position": 22,
          "box": [
            3614,
            378,
            3787,
            788
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_22.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.952,
          "position": 23,
          "box": [
            3767,
            348,
            3968,
            792
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_23.jpg"
        },
        {
          "brand": "bacardi",
          "confidence": 0.391,
          "position": 24,
          "box": [
            3927,
            378,
            4032,
            790
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_1_Pos_24.jpg"
        }
      ]
    },
    {
      "shelf_number": 2,
      "item_count": 29,
      "items": [
        {
          "brand": "Barcelo",
          "confidence": 0.057,
          "position": 25,
          "box": [
            0,
            979,
            111,
            1461
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_01.jpg"
        },
        {
          "brand": "Goslings",
          "confidence": 0.308,
          "position": 26,
          "box": [
            88,
            994,
            308,
            1464
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_02.jpg"
        },
        {
          "brand": "Wray_and_Nephew",
          "confidence": 0.777,
          "position": 27,
          "box": [
            616,
            987,
            771,
            1464
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_03.jpg"
        },
        {
          "brand": "Wray_and_Nephew",
          "confidence": 0.778,
          "position": 28,
          "box": [
            738,
            1006,
            889,
            1462
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_04.jpg"
        },
        {
          "brand": "Wray_and_Nephew",
          "confidence": 0.936,
          "position": 29,
          "box": [
            862,
            987,
            1011,
            1465
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_05.jpg"
        },
        {
          "brand": "Wray_and_Nephew",
          "confidence": 0.939,
          "position": 30,
          "box": [
            979,
            991,
            1131,
            1469
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_06.jpg"
        },
        {
          "brand": "Wray_and_Nephew",
          "confidence": 0.972,
          "position": 31,
          "box": [
            1118,
            964,
            1272,
            1468
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_07.jpg"
        },
        {
          "brand": "Wray_and_Nephew",
          "confidence": 0.97,
          "position": 32,
          "box": [
            1239,
            960,
            1393,
            1469
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_08.jpg"
        },
        {
          "brand": "Wray_and_Nephew",
          "confidence": 0.985,
          "position": 33,
          "box": [
            1380,
            987,
            1591,
            1470
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_09.jpg"
        },
        {
          "brand": "Wray_and_Nephew",
          "confidence": 0.937,
          "position": 34,
          "box": [
            1574,
            989,
            1774,
            1467
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_10.jpg"
        },
        {
          "brand": "Wray_and_Nephew",
          "confidence": 0.975,
          "position": 35,
          "box": [
            1769,
            994,
            1965,
            1468
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_11.jpg"
        },
        {
          "brand": "Worthy_Park",
          "confidence": 0.94,
          "position": 36,
          "box": [
            1937,
            986,
            2077,
            1467
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_12.jpg"
        },
        {
          "brand": "Worthy_Park",
          "confidence": 0.823,
          "position": 37,
          "box": [
            2055,
            974,
            2204,
            1466
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_13.jpg"
        },
        {
          "brand": "Worthy_Park",
          "confidence": 0.96,
          "position": 38,
          "box": [
            2172,
            984,
            2318,
            1463
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_14.jpg"
        },
        {
          "brand": "Worthy_Park",
          "confidence": 0.837,
          "position": 39,
          "box": [
            2291,
            972,
            2441,
            1463
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_15.jpg"
        },
        {
          "brand": "RumHaven",
          "confidence": 0.905,
          "position": 40,
          "box": [
            2403,
            971,
            2548,
            1436
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_16.jpg"
        },
        {
          "brand": "RumHaven",
          "confidence": 0.913,
          "position": 41,
          "box": [
            2508,
            976,
            2652,
            1447
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_17.jpg"
        },
        {
          "brand": "RumHaven",
          "confidence": 0.885,
          "position": 42,
          "box": [
            2612,
            972,
            2761,
            1454
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_18.jpg"
        },
        {
          "brand": "RumHaven",
          "confidence": 0.756,
          "position": 43,
          "box": [
            2735,
            982,
            2868,
            1423
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_19.jpg"
        },
        {
          "brand": "RumHaven",
          "confidence": 0.477,
          "position": 44,
          "box": [
            2823,
            993,
            3007,
            1458
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_20.jpg"
        },
        {
          "brand": "ron_cartavio_silver copy",
          "confidence": 0.239,
          "position": 45,
          "box": [
            2970,
            977,
            3128,
            1466
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_21.jpg"
        },
        {
          "brand": "capricho_silvestre",
          "confidence": 0.259,
          "position": 46,
          "box": [
            3094,
            1016,
            3242,
            1468
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_22.jpg"
        },
        {
          "brand": "Ron_cartby",
          "confidence": 0.176,
          "position": 47,
          "box": [
            3210,
            997,
            3362,
            1470
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_23.jpg"
        },
        {
          "brand": "Carib",
          "confidence": 0.299,
          "position": 48,
          "box": [
            3326,
            1014,
            3472,
            1466
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_24.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.069,
          "position": 49,
          "box": [
            3436,
            1101,
            3572,
            1471
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_25.jpg"
        },
        {
          "brand": "x",
          "confidence": 0.296,
          "position": 50,
          "box": [
            3524,
            1106,
            3723,
            1474
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_26.jpg"
        },
        {
          "brand": "Barcelo",
          "confidence": 0.167,
          "position": 51,
          "box": [
            3688,
            1036,
            3868,
            1473
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_27.jpg"
        },
        {
          "brand": "crown_royal",
          "confidence": 0.062,
          "position": 52,
          "box": [
            3819,
            1056,
            3957,
            1462
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_28.jpg"
        },
        {
          "brand": "Cruzan",
          "confidence": 0.099,
          "position": 53,
          "box": [
            3901,
            1029,
            4032,
            1471
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_2_Pos_29.jpg"
        }
      ]
    },
    {
      "shelf_number": 3,
      "item_count": 29,
      "items": [
        {
          "brand": "crown_royal",
          "confidence": 0.199,
          "position": 54,
          "box": [
            0,
            1666,
            151,
            2136
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_01.jpg"
        },
        {
          "brand": "bounty_coconut_rum",
          "confidence": 0.114,
          "position": 55,
          "box": [
            116,
            1661,
            283,
            2124
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_02.jpg"
        },
        {
          "brand": "zaya",
          "confidence": 0.105,
          "position": 56,
          "box": [
            241,
            1653,
            423,
            2118
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_03.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.3288,
          "position": 57,
          "box": [
            374,
            1657,
            510,
            2113
          ],
          "corrected": true,
          "method": "neighbor(4)",
          "crop_path": "detected_crops\\Shelf_3_Pos_04.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.26304,
          "position": 58,
          "box": [
            753,
            1691,
            842,
            2048
          ],
          "corrected": true,
          "method": "neighbor(6)",
          "crop_path": "detected_crops\\Shelf_3_Pos_05.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.411,
          "position": 59,
          "box": [
            794,
            1651,
            961,
            2125
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_06.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.69,
          "position": 60,
          "box": [
            914,
            1627,
            1083,
            2122
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_07.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.665,
          "position": 61,
          "box": [
            1048,
            1634,
            1217,
            2123
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_08.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.558,
          "position": 62,
          "box": [
            1175,
            1652,
            1342,
            2116
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_09.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.601,
          "position": 63,
          "box": [
            1310,
            1636,
            1498,
            2123
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_10.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.515,
          "position": 64,
          "box": [
            1469,
            1631,
            1609,
            2117
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_11.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.551,
          "position": 65,
          "box": [
            1578,
            1637,
            1719,
            2122
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_12.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.689,
          "position": 66,
          "box": [
            1694,
            1632,
            1841,
            2119
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_13.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.857,
          "position": 67,
          "box": [
            1813,
            1639,
            1988,
            2116
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_14.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.82,
          "position": 68,
          "box": [
            1966,
            1622,
            2152,
            2105
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_15.jpg"
        },
        {
          "brand": "branq_de_jagu_",
          "confidence": 0.437,
          "position": 69,
          "box": [
            2184,
            1759,
            2346,
            2093
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_16.jpg"
        },
        {
          "brand": "grand_marnier",
          "confidence": 0.603,
          "position": 70,
          "box": [
            2343,
            1785,
            2481,
            2095
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_17.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.263,
          "position": 71,
          "box": [
            2480,
            1651,
            2608,
            2096
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_18.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.493,
          "position": 72,
          "box": [
            2569,
            1653,
            2714,
            2104
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_19.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.752,
          "position": 73,
          "box": [
            2674,
            1620,
            2852,
            2099
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_20.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.868,
          "position": 74,
          "box": [
            2818,
            1625,
            3012,
            2097
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_21.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.943,
          "position": 75,
          "box": [
            2978,
            1624,
            3189,
            2088
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_22.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.83,
          "position": 76,
          "box": [
            3156,
            1622,
            3340,
            2087
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_23.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.4635,
          "position": 77,
          "box": [
            3311,
            1656,
            3464,
            2091
          ],
          "corrected": true,
          "method": "sequence",
          "crop_path": "detected_crops\\Shelf_3_Pos_24.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.618,
          "position": 78,
          "box": [
            3409,
            1624,
            3577,
            2086
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_25.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.4635,
          "position": 79,
          "box": [
            3536,
            1629,
            3702,
            2080
          ],
          "corrected": true,
          "method": "sequence",
          "crop_path": "detected_crops\\Shelf_3_Pos_26.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.7544,
          "position": 80,
          "box": [
            3699,
            1764,
            3866,
            2074
          ],
          "corrected": true,
          "method": "neighbor(3)",
          "crop_path": "detected_crops\\Shelf_3_Pos_27.jpg"
        },
        {
          "brand": "Don_Q",
          "confidence": 0.664,
          "position": 81,
          "box": [
            3802,
            1676,
            3965,
            2075
          ],
          "corrected": true,
          "method": "neighbor(3)",
          "crop_path": "detected_crops\\Shelf_3_Pos_28.jpg"
        },
        {
          "brand": "bacardi",
          "confidence": 0.071,
          "position": 82,
          "box": [
            3940,
            1653,
            4032,
            2081
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_3_Pos_29.jpg"
        }
      ]
    },
    {
      "shelf_number": 4,
      "item_count": 28,
      "items": [
        {
          "brand": "Cruzan",
          "confidence": 0.389,
          "position": 83,
          "box": [
            12,
            2287,
            176,
            2729
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_01.jpg"
        },
        {
          "brand": "Cruzan",
          "confidence": 0.588,
          "position": 84,
          "box": [
            120,
            2289,
            328,
            2728
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_02.jpg"
        },
        {
          "brand": "Cruzan",
          "confidence": 0.31120000000000003,
          "position": 85,
          "box": [
            426,
            2301,
            583,
            2717
          ],
          "corrected": true,
          "method": "neighbor(2)",
          "crop_path": "detected_crops\\Shelf_4_Pos_03.jpg"
        },
        {
          "brand": "Cruzan",
          "confidence": 0.31120000000000003,
          "position": 86,
          "box": [
            765,
            2285,
            951,
            2699
          ],
          "corrected": true,
          "method": "neighbor(3)",
          "crop_path": "detected_crops\\Shelf_4_Pos_04.jpg"
        },
        {
          "brand": "Cruzan",
          "confidence": 0.31120000000000003,
          "position": 87,
          "box": [
            910,
            2289,
            1075,
            2697
          ],
          "corrected": true,
          "method": "neighbor(4)",
          "crop_path": "detected_crops\\Shelf_4_Pos_05.jpg"
        },
        {
          "brand": "Cruzan",
          "confidence": 0.23340000000000002,
          "position": 88,
          "box": [
            1035,
            2286,
            1202,
            2695
          ],
          "corrected": true,
          "method": "sequence",
          "crop_path": "detected_crops\\Shelf_4_Pos_06.jpg"
        },
        {
          "brand": "Cruzan",
          "confidence": 0.4704,
          "position": 89,
          "box": [
            1171,
            2273,
            1367,
            2680
          ],
          "corrected": true,
          "method": "neighbor(4)",
          "crop_path": "detected_crops\\Shelf_4_Pos_07.jpg"
        },
        {
          "brand": "Cruzan",
          "confidence": 0.24896000000000004,
          "position": 90,
          "box": [
            1332,
            2268,
            1500,
            2678
          ],
          "corrected": true,
          "method": "neighbor(4)",
          "crop_path": "detected_crops\\Shelf_4_Pos_08.jpg"
        },
        {
          "brand": "Parrot_Bay",
          "confidence": 0.953,
          "position": 91,
          "box": [
            1461,
            2284,
            1600,
            2680
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_09.jpg"
        },
        {
          "brand": "Parrot_Bay",
          "confidence": 0.977,
          "position": 92,
          "box": [
            1575,
            2285,
            1733,
            2681
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_10.jpg"
        },
        {
          "brand": "Parrot_Bay",
          "confidence": 0.99,
          "position": 93,
          "box": [
            1719,
            2276,
            1861,
            2675
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_11.jpg"
        },
        {
          "brand": "Parrot_Bay",
          "confidence": 0.986,
          "position": 94,
          "box": [
            1842,
            2276,
            1977,
            2676
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_12.jpg"
        },
        {
          "brand": "Parrot_Bay",
          "confidence": 0.917,
          "position": 96,
          "box": [
            1964,
            2257,
            2128,
            2668
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_14.jpg"
        },
        {
          "brand": "Parrot_Bay",
          "confidence": 0.915,
          "position": 97,
          "box": [
            2102,
            2262,
            2261,
            2659
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_15.jpg"
        },
        {
          "brand": "Parrot_Bay",
          "confidence": 0.9,
          "position": 98,
          "box": [
            2239,
            2246,
            2394,
            2660
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_16.jpg"
        },
        {
          "brand": "cazadores_tequila",
          "confidence": 0.37,
          "position": 99,
          "box": [
            2369,
            2268,
            2507,
            2636
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_17.jpg"
        },
        {
          "brand": "cazadores_tequila",
          "confidence": 0.597,
          "position": 100,
          "box": [
            2477,
            2266,
            2608,
            2619
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_18.jpg"
        },
        {
          "brand": "brugal",
          "confidence": 0.618,
          "position": 101,
          "box": [
            2580,
            2240,
            2734,
            2643
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_19.jpg"
        },
        {
          "brand": "brugal_anejo",
          "confidence": 0.6616,
          "position": 102,
          "box": [
            2696,
            2251,
            2860,
            2637
          ],
          "corrected": true,
          "method": "neighbor(5)",
          "crop_path": "detected_crops\\Shelf_4_Pos_20.jpg"
        },
        {
          "brand": "brugal_anejo",
          "confidence": 0.827,
          "position": 103,
          "box": [
            2822,
            2254,
            2967,
            2616
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_21.jpg"
        },
        {
          "brand": "brugal_anejo",
          "confidence": 0.861,
          "position": 104,
          "box": [
            2920,
            2245,
            3072,
            2626
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_22.jpg"
        },
        {
          "brand": "brugal_anejo",
          "confidence": 0.754,
          "position": 105,
          "box": [
            3024,
            2247,
            3190,
            2627
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_23.jpg"
        },
        {
          "brand": "brugal_anejo",
          "confidence": 0.658,
          "position": 106,
          "box": [
            3143,
            2244,
            3305,
            2626
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_24.jpg"
        },
        {
          "brand": "brugal_anejo",
          "confidence": 0.91,
          "position": 107,
          "box": [
            3256,
            2238,
            3432,
            2624
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_25.jpg"
        },
        {
          "brand": "brugal_anejo",
          "confidence": 0.906,
          "position": 108,
          "box": [
            3387,
            2226,
            3561,
            2614
          ],
          "corrected": false,
          "method": "",
          "crop_path": "detected_crops\\Shelf_4_Pos_26.jpg"
        },
        {
          "brand": "brugal_anejo",
          "confidence": 0.6888000000000001,
          "position": 109,
          "box": [
            3509,
            2231,
            3668,
            2605
          ],
          "corrected": true,
          "method": "neighbor(5)",
          "crop_path": "detected_crops\\Shelf_4_Pos_27.jpg"
        },
        {
          "brand": "brugal_anejo",
          "confidence": 0.6032000000000001,
          "position": 110,
          "box": [
            3622,
            2222,
            3796,
            2600
          ],
          "corrected": true,
          "method": "neighbor(5)",
          "crop_path": "detected_crops\\Shelf_4_Pos_28.jpg"
        }
      ]
    }
  ]
};

// Extended brand color mapping
const brandColors = {
  // Original brands
  "Bellissima Zero Sugar Sparkling Wine": "#F59E0B",
  "Seagram's Vodka": "#3B82F6",
  "New Amsterdam Orange Flavored Vodka": "#EF4444",
  "SVEDKA Original Vodka": "#8B5CF6",
  "SVEDKA Citron Lemon Lime Flavored Vodka": "#10B981",
  // New brands from the second JSON format
  "Cruzan": "#F97316",
  "Mount Gay": "#DC2626",
  "Patron": "#84CC16",
  "Malibu": "#06B6D4",
  "Brugal": "#A855F7",
  "Meya": "#EC4899",
  "Havana Club": "#14B8A6",
  "Titos": "#F59E0B",
  "Barcelo": "#6366F1",
  "Carib": "#22C55E",
  "Bacardi": "#EF4444",
  "Kraken": "#1F2937",
  "Goslings": "#92400E",
  "Wray & Nephew": "#FBBF24",
  "Don Q": "#7C3AED",
  "Ezlu": "#FB7185",
  "Worthy Park": "#34D399",
  "Auxhnal": "#A78BFA",
  "Gordons": "#4ADE80",
  "Loooni": "#F472B6",
  "Unknown": "#9CA3AF"
};

// Generate a color for brands not in the mapping
const generateBrandColor = (brand) => {
  let hash = 0;
  for (let i = 0; i < brand.length; i++) {
    hash = brand.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h = hash % 360;
  return `hsl(${h}, 70%, 50%)`;
};

const getBrandColor = (brand) => {
  return brandColors[brand] || generateBrandColor(brand);
};

const defaultShelfConfig = {
  total_shelves: 3,
  shelfWidth: 12,
  shelfHeight: 2.2,
  shelfDepth: 3
};

// Helper to get bounding box from item (supports both formats)
const getItemBox = (item) => {
  return item.box || item.position || [0, 0, 0, 0];
};

// Helper to get confidence from item (supports both formats)
const getItemConfidence = (item) => {
  return item.confidence || item.detection_confidence || item.ocr_confidence || 0;
};

export default function Planogram3D() {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const animationRef = useRef(null);
  const mouseRef = useRef({ isDown: false, lastX: 0, lastY: 0 });
  const rotationRef = useRef({ x: 0.3, y: -0.5 });
  
  const [data, setData] = useState(sampleData);
  const [jsonInput, setJsonInput] = useState('');
  const [showJsonInput, setShowJsonInput] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [zoom, setZoom] = useState(10);
  const [depthRows, setDepthRows] = useState(3);
  const [sceneKey, setSceneKey] = useState(0);

  const hasData = data !== null && data.shelves && data.shelves.length > 0;

  // Calculate image dimensions dynamically from data
  const imageDimensions = useMemo(() => {
    if (!hasData) return { maxX: 1280, maxY: 720 };
    
    let maxX = 0;
    let maxY = 0;
    
    data.shelves.forEach(shelf => {
      shelf.items.forEach(item => {
        const box = getItemBox(item);
        if (box[2] > maxX) maxX = box[2];
        if (box[3] > maxY) maxY = box[3];
      });
    });
    
    // Add some padding
    return { 
      maxX: Math.max(maxX * 1.05, 1280), 
      maxY: Math.max(maxY * 1.05, 720) 
    };
  }, [data, hasData]);

  const processedData = useMemo(() => {
    if (!hasData) return null;
    
    const { maxX } = imageDimensions;
    const shelfWidth = 12;
    const shelfHeight = 2.2;
    const shelfDepth = 3;
    const totalShelves = data.total_shelves || data.shelves.length;
    
    return {
      ...data,
      total_shelves: totalShelves,
      shelves: data.shelves.map((shelf, shelfIndex) => ({
        ...shelf,
        normalizedItems: shelf.items.map(item => {
          const box = getItemBox(item);
          const [x1, y1, x2, y2] = box;
          const width = (x2 - x1) / maxX * shelfWidth * 0.8;
          const height = (y2 - y1) / (maxX * 0.4) * 1.2; // Proportional height
          const posX = ((x1 + x2) / 2 / maxX - 0.5) * shelfWidth;
          // FIX: Position bottles on the shelf surface, not floating
          // Shelves are at y = i * shelfHeight, so shelf 1 (top) maps to highest y
          const posY = (totalShelves - 1 - shelfIndex) * shelfHeight;
          
          return {
            ...item,
            confidence: getItemConfidence(item),
            width: Math.max(width, 0.15),
            height: Math.max(Math.min(height, 1.5), 0.5), // Clamp height
            depth: 0.15,
            posX,
            posY,
            posZ: 0
          };
        })
      })),
      shelfWidth,
      shelfHeight,
      shelfDepth
    };
  }, [data, hasData, imageDimensions]);

  const cleanup = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    
    if (rendererRef.current) {
      rendererRef.current.dispose();
      if (rendererRef.current.domElement && rendererRef.current.domElement.parentNode) {
        rendererRef.current.domElement.parentNode.removeChild(rendererRef.current.domElement);
      }
      rendererRef.current = null;
    }
    
    if (sceneRef.current) {
      sceneRef.current.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      sceneRef.current = null;
    }
    
    cameraRef.current = null;
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    cleanup();

    while (containerRef.current.firstChild) {
      containerRef.current.removeChild(containerRef.current.firstChild);
    }

    const config = processedData || defaultShelfConfig;
    const totalShelves = config.total_shelves || defaultShelfConfig.total_shelves;
    const shelfWidth = config.shelfWidth || defaultShelfConfig.shelfWidth;
    const shelfHeight = config.shelfHeight || defaultShelfConfig.shelfHeight;
    const shelfDepth = config.shelfDepth || defaultShelfConfig.shelfDepth;
    const shelfThickness = 0.1; // Shelf thickness for positioning bottles

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8fafc);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      50,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = zoom;
    camera.position.y = totalShelves * 1.2; // Adjust camera based on shelf count
    camera.position.x = 2;
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 0.9);
    mainLight.position.set(10, 15, 10);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.4);
    fillLight.position.set(-5, 5, -5);
    scene.add(fillLight);

    const topLight = new THREE.PointLight(0xffffff, 0.6);
    topLight.position.set(0, 10, 2);
    scene.add(topLight);

    // Frame materials
    const frameColor = 0x94a3b8;
    const frameMaterial = new THREE.MeshStandardMaterial({
      color: frameColor,
      metalness: 0.3,
      roughness: 0.5
    });

    // Back panel
    const backPanelGeometry = new THREE.BoxGeometry(
      shelfWidth + 1.5,
      totalShelves * shelfHeight + 1.5,
      0.15
    );
    const backPanelMaterial = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.1,
      roughness: 0.9
    });
    const backPanel = new THREE.Mesh(backPanelGeometry, backPanelMaterial);
    backPanel.position.z = -shelfDepth / 2 - 0.1;
    backPanel.position.y = totalShelves * shelfHeight / 2;
    backPanel.receiveShadow = true;
    scene.add(backPanel);

    // Create shelves
    for (let i = 0; i <= totalShelves; i++) {
      const shelfGeometry = new THREE.BoxGeometry(shelfWidth + 1, shelfThickness, shelfDepth);
      const shelfMaterial = new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        metalness: 0.2,
        roughness: 0.6
      });
      const shelf = new THREE.Mesh(shelfGeometry, shelfMaterial);
      shelf.position.y = i * shelfHeight;
      shelf.position.z = 0;
      shelf.castShadow = true;
      shelf.receiveShadow = true;
      scene.add(shelf);

      const lipGeometry = new THREE.BoxGeometry(shelfWidth + 1, 0.15, 0.08);
      const lipMaterial = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        metalness: 0.3,
        roughness: 0.4
      });
      const lip = new THREE.Mesh(lipGeometry, lipMaterial);
      lip.position.y = i * shelfHeight + 0.075;
      lip.position.z = shelfDepth / 2;
      scene.add(lip);
    }

    // Side panels
    const sidePanelGeometry = new THREE.BoxGeometry(
      0.15,
      totalShelves * shelfHeight + 1.5,
      shelfDepth + 0.3
    );
    
    const leftPanel = new THREE.Mesh(sidePanelGeometry, frameMaterial.clone());
    leftPanel.position.x = -(shelfWidth + 1) / 2;
    leftPanel.position.y = totalShelves * shelfHeight / 2;
    leftPanel.castShadow = true;
    scene.add(leftPanel);
    
    const rightPanel = new THREE.Mesh(sidePanelGeometry, frameMaterial.clone());
    rightPanel.position.x = (shelfWidth + 1) / 2;
    rightPanel.position.y = totalShelves * shelfHeight / 2;
    rightPanel.castShadow = true;
    scene.add(rightPanel);

    // Top panel
    const topPanelGeometry = new THREE.BoxGeometry(shelfWidth + 1.5, 0.15, shelfDepth + 0.3);
    const topPanel = new THREE.Mesh(topPanelGeometry, frameMaterial.clone());
    topPanel.position.y = totalShelves * shelfHeight + 0.75;
    scene.add(topPanel);

    // Create bottles only if data is loaded
    if (processedData && processedData.shelves) {
      const rowSpacing = (shelfDepth - 0.5) / depthRows;
      
      processedData.shelves.forEach((shelf) => {
        shelf.normalizedItems.forEach((item) => {
          for (let row = 0; row < depthRows; row++) {
            const zOffset = -shelfDepth / 2 + 0.4 + row * rowSpacing;
            const variation = (Math.random() - 0.5) * 0.02;
            const heightVariation = 1 + (Math.random() - 0.5) * 0.1;
            
            const bottleRadius = item.width / 2;
            const bottleHeight = item.height * heightVariation;
            
            const bottleGeometry = new THREE.CylinderGeometry(
              bottleRadius * 0.9,
              bottleRadius,
              bottleHeight,
              16
            );
            
            const color = new THREE.Color(getBrandColor(item.brand));
            const rowDarkening = 1 - (row * 0.1);
            
            const bottleMaterial = new THREE.MeshStandardMaterial({
              color: color.clone().multiplyScalar(rowDarkening),
              metalness: 0.3,
              roughness: 0.2,
              transparent: true,
              opacity: 0.95
            });
            
            const bottle = new THREE.Mesh(bottleGeometry, bottleMaterial);
            // FIX: Position bottle so it sits ON the shelf surface
            // item.posY is the shelf surface Y position
            // Add half shelf thickness to get top of shelf, then add half bottle height
            bottle.position.set(
              item.posX + variation,
              item.posY + shelfThickness / 2 + bottleHeight / 2,
              zOffset
            );
            bottle.castShadow = true;
            bottle.receiveShadow = true;
            scene.add(bottle);

            // Neck - positioned relative to bottle top
            const neckHeight = bottleHeight * 0.3;
            const neckGeometry = new THREE.CylinderGeometry(
              bottleRadius * 0.35,
              bottleRadius * 0.5,
              neckHeight,
              12
            );
            const neckMaterial = new THREE.MeshStandardMaterial({
              color: color.clone().multiplyScalar(rowDarkening * 1.1),
              metalness: 0.4,
              roughness: 0.2,
              transparent: true,
              opacity: 0.95
            });
            const neck = new THREE.Mesh(neckGeometry, neckMaterial);
            neck.position.set(
              item.posX + variation,
              item.posY + shelfThickness / 2 + bottleHeight + neckHeight / 2,
              zOffset
            );
            neck.castShadow = true;
            scene.add(neck);

            // Cap - positioned on top of neck
            const capGeometry = new THREE.CylinderGeometry(
              bottleRadius * 0.4,
              bottleRadius * 0.35,
              0.1,
              12
            );
            const capMaterial = new THREE.MeshStandardMaterial({
              color: 0x475569,
              metalness: 0.8,
              roughness: 0.2
            });
            const cap = new THREE.Mesh(capGeometry, capMaterial);
            cap.position.set(
              item.posX + variation,
              item.posY + shelfThickness / 2 + bottleHeight + neckHeight + 0.05,
              zOffset
            );
            scene.add(cap);

            // Label (front row only)
            if (row === depthRows - 1) {
              const labelGeometry = new THREE.BoxGeometry(
                bottleRadius * 1.6,
                bottleHeight * 0.45,
                0.01
              );
              const labelMaterial = new THREE.MeshStandardMaterial({
                color: 0xffffff,
                metalness: 0,
                roughness: 1
              });
              const label = new THREE.Mesh(labelGeometry, labelMaterial);
              label.position.set(
                item.posX + variation,
                item.posY + shelfThickness / 2 + bottleHeight / 2,
                zOffset + bottleRadius + 0.01
              );
              scene.add(label);

              const stripeGeometry = new THREE.BoxGeometry(
                bottleRadius * 1.5,
                bottleHeight * 0.15,
                0.015
              );
              const stripeMaterial = new THREE.MeshStandardMaterial({
                color: color,
                metalness: 0.1,
                roughness: 0.5
              });
              const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
              stripe.position.set(
                item.posX + variation,
                item.posY + shelfThickness / 2 + bottleHeight / 2 + bottleHeight * 0.1,
                zOffset + bottleRadius + 0.02
              );
              scene.add(stripe);
            }
          }
        });
      });
    }

    // Floor
    const floorGeometry = new THREE.PlaneGeometry(30, 30);
    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.1,
      roughness: 0.9
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.5;
    floor.receiveShadow = true;
    scene.add(floor);

    // Grid
    const gridHelper = new THREE.GridHelper(20, 40, 0xcbd5e1, 0xe2e8f0);
    gridHelper.position.y = -0.49;
    scene.add(gridHelper);

    // Animation loop
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      
      if (autoRotate && !mouseRef.current.isDown) {
        rotationRef.current.y += 0.002;
      }
      
      scene.rotation.y = rotationRef.current.y;
      scene.rotation.x = rotationRef.current.x;
      camera.position.z = zoom;
      
      renderer.render(scene, camera);
    };
    animate();

    // Event handlers
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;
      cameraRef.current.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };

    const handleMouseDown = (e) => {
      mouseRef.current.isDown = true;
      mouseRef.current.lastX = e.clientX;
      mouseRef.current.lastY = e.clientY;
    };

    const handleMouseUp = () => {
      mouseRef.current.isDown = false;
    };

    const handleMouseMove = (e) => {
      if (!mouseRef.current.isDown) return;
      const deltaX = e.clientX - mouseRef.current.lastX;
      const deltaY = e.clientY - mouseRef.current.lastY;
      rotationRef.current.y += deltaX * 0.005;
      rotationRef.current.x += deltaY * 0.005;
      rotationRef.current.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, rotationRef.current.x));
      mouseRef.current.lastX = e.clientX;
      mouseRef.current.lastY = e.clientY;
    };

    const handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        mouseRef.current.isDown = true;
        mouseRef.current.lastX = e.touches[0].clientX;
        mouseRef.current.lastY = e.touches[0].clientY;
      }
    };

    const handleTouchEnd = () => {
      mouseRef.current.isDown = false;
    };

    const handleTouchMove = (e) => {
      if (!mouseRef.current.isDown || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - mouseRef.current.lastX;
      const deltaY = e.touches[0].clientY - mouseRef.current.lastY;
      rotationRef.current.y += deltaX * 0.005;
      rotationRef.current.x += deltaY * 0.005;
      rotationRef.current.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, rotationRef.current.x));
      mouseRef.current.lastX = e.touches[0].clientX;
      mouseRef.current.lastY = e.touches[0].clientY;
    };

    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);
    renderer.domElement.addEventListener('touchstart', handleTouchStart);
    renderer.domElement.addEventListener('touchend', handleTouchEnd);
    renderer.domElement.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement) {
        renderer.domElement.removeEventListener('mousedown', handleMouseDown);
        renderer.domElement.removeEventListener('touchstart', handleTouchStart);
        renderer.domElement.removeEventListener('touchend', handleTouchEnd);
        renderer.domElement.removeEventListener('touchmove', handleTouchMove);
      }
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      cleanup();
    };
  }, [processedData, zoom, autoRotate, depthRows, sceneKey, cleanup]);

  const handleJsonSubmit = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setSceneKey(prev => prev + 1);
      setData(parsed);
      setShowJsonInput(false);
      setJsonInput('');
    } catch (e) {
      alert('Invalid JSON format');
    }
  };

  const handleLoadSample = () => {
    setSceneKey(prev => prev + 1);
    setData(sampleData);
    setShowJsonInput(false);
    setJsonInput('');
  };

  const handleClearData = () => {
    setSceneKey(prev => prev + 1);
    setData(null);
  };

  const brandStats = useMemo(() => {
    if (!hasData) return {};
    const stats = {};
    data.shelves.forEach(shelf => {
      shelf.items.forEach(item => {
        if (!stats[item.brand]) {
          stats[item.brand] = 0;
        }
        stats[item.brand]++;
      });
    });
    return stats;
  }, [data, hasData]);

  const totalBottles = useMemo(() => {
    if (!hasData) return 0;
    return data.total_bottles || data.shelves.reduce((sum, shelf) => sum + shelf.items.length, 0);
  }, [data, hasData]);

  return (
    <div className="fixed inset-0 w-screen h-screen bg-slate-100 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white p-4 flex items-center justify-between border-b border-slate-200 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-slate-800">3D Planogram Viewer</h1>
          <p className="text-slate-500 text-sm">
            {hasData ? 'Interactive shelf visualization with depth' : 'Load JSON data to display products'}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowJsonInput(!showJsonInput)}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm font-medium shadow-sm"
          >
            Load JSON
          </button>
          {hasData && (
            <button
              onClick={handleClearData}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm font-medium shadow-sm"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium shadow-sm ${
              autoRotate ? 'bg-emerald-500 hover:bg-emerald-600 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
            }`}
          >
            {autoRotate ? 'Rotating' : 'Static'}
          </button>
        </div>
      </div>

      {/* JSON Input Modal */}
      {showJsonInput && (
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-2xl mx-4 border border-slate-200 shadow-2xl">
            <h2 className="text-lg font-bold text-slate-800 mb-2">Paste JSON Data</h2>
            <p className="text-slate-500 text-sm mb-4">
              Supports both formats: <code className="bg-slate-100 px-1 rounded">box</code> or <code className="bg-slate-100 px-1 rounded">position</code> fields
            </p>
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              className="w-full h-64 bg-slate-50 text-slate-800 p-4 rounded-lg font-mono text-sm border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
              placeholder='{"total_shelves": 3, "shelves": [{"shelf_number": 1, "items": [{"brand": "...", "box": [x1,y1,x2,y2]}]}]}'
            />
            <div className="flex justify-between mt-4">
              <button
                onClick={handleLoadSample}
                className="px-4 py-2 bg-violet-500 hover:bg-violet-600 text-white rounded-lg font-medium shadow-sm"
              >
                Load Sample Data
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowJsonInput(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleJsonSubmit}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium shadow-sm"
                >
                  Load
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex min-h-0">
        {/* 3D Viewer */}
        <div className="flex-1 relative">
          <div key={sceneKey} ref={containerRef} className="absolute inset-0" />
          
          {/* Empty state overlay */}
          {!hasData && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-white/95 p-8 rounded-xl border border-slate-200 text-center pointer-events-auto shadow-xl">
                <div className="text-6xl mb-4">📦</div>
                <h2 className="text-xl font-bold text-slate-800 mb-2">No Products Loaded</h2>
                <p className="text-slate-500 mb-4">Load JSON data to visualize products on the shelves</p>
                <button
                  onClick={() => setShowJsonInput(true)}
                  className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium shadow-sm"
                >
                  Load JSON Data
                </button>
              </div>
            </div>
          )}
          
          {/* Controls overlay */}
          <div className="absolute bottom-4 left-4 bg-white/95 p-4 rounded-xl border border-slate-200 shadow-lg">
            <div className="mb-4">
              <p className="text-slate-700 text-sm font-medium mb-2">Zoom</p>
              <input
                type="range"
                min="5"
                max="25"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-32 accent-blue-500"
              />
            </div>
            <div>
              <p className="text-slate-700 text-sm font-medium mb-2">Depth Rows: {depthRows}</p>
              <input
                type="range"
                min="1"
                max="5"
                value={depthRows}
                onChange={(e) => setDepthRows(Number(e.target.value))}
                className="w-32 accent-blue-500"
              />
            </div>
            <p className="text-slate-400 text-xs mt-3">Drag to rotate view</p>
          </div>

          {/* Stats overlay */}
          <div className="absolute top-4 left-4 bg-white/95 p-4 rounded-xl border border-slate-200 shadow-lg">
            <p className="text-slate-800 font-bold mb-2">Statistics</p>
            <p className="text-slate-600 text-sm">Shelves: {hasData ? (data.total_shelves || data.shelves.length) : defaultShelfConfig.total_shelves}</p>
            <p className="text-slate-600 text-sm">Products: {totalBottles}</p>
            <p className="text-slate-600 text-sm">Depth Rows: {depthRows}</p>
            <p className="text-slate-400 text-xs mt-1">
              Total displayed: {totalBottles * depthRows}
            </p>
            {!hasData && (
              <p className="text-amber-600 text-xs mt-2 font-medium">⚠️ No data loaded</p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-72 bg-white p-4 overflow-y-auto border-l border-slate-200 shadow-lg">
          <h3 className="text-slate-800 font-bold mb-4">Brand Legend</h3>
          
          {!hasData ? (
            <div className="text-slate-500 text-sm p-4 bg-slate-50 rounded-lg text-center border border-slate-200">
              <p>No products loaded</p>
              <p className="text-xs mt-2 text-slate-400">Load JSON data to see brand information</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {Object.entries(brandStats)
                .sort((a, b) => b[1] - a[1]) // Sort by count descending
                .map(([brand, count]) => (
                <div key={brand} className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors border border-slate-100">
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0 shadow-sm"
                    style={{ backgroundColor: getBrandColor(brand) }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-700 text-xs font-medium truncate">{brand}</p>
                    <p className="text-slate-400 text-xs">{count} × {depthRows} = {count * depthRows}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {hasData && (
            <div className="mt-6 pt-4 border-t border-slate-200">
              <h3 className="text-slate-800 font-bold mb-2">Per Shelf</h3>
              <div className="max-h-40 overflow-y-auto">
                {data.shelves.map((shelf, i) => (
                  <div key={i} className="flex justify-between text-sm py-1">
                    <span className="text-slate-500">Shelf {shelf.shelf_number}</span>
                    <span className="text-slate-700 font-medium">{shelf.item_count || shelf.items.length} items</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-200">
            <h3 className="text-slate-800 font-bold mb-2">Controls</h3>
            <ul className="text-slate-500 text-xs space-y-1">
              <li>• Drag to rotate view</li>
              <li>• Adjust zoom level</li>
              <li>• Change depth rows</li>
              <li>• Toggle auto-rotation</li>
              <li>• Load custom JSON</li>
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200">
            <h3 className="text-slate-800 font-bold mb-2">Supported Formats</h3>
            <div className="text-slate-500 text-xs space-y-2">
              <div className="bg-slate-50 p-2 rounded border border-slate-100">
                <p className="font-medium text-slate-600">Format 1:</p>
                <code className="text-xs">box: [x1,y1,x2,y2]</code>
              </div>
              <div className="bg-slate-50 p-2 rounded border border-slate-100">
                <p className="font-medium text-slate-600">Format 2:</p>
                <code className="text-xs">position: [x1,y1,x2,y2]</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}