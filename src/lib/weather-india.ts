// Weather-based outfit suggestions for Indian states
export interface WeatherSuggestion {
  state: string
  weather: string
  temperature: number
  suggestions: string[]
  traditionalOutfits: string[]
  modernOutfits: string[]
}

export const getWeatherSuggestions = (state: string, temperature: number): WeatherSuggestion => {
  const weather = temperature > 35 ? 'Hot' : temperature > 25 ? 'Mild' : 'Cold'
  
  const suggestions: { [key: string]: WeatherSuggestion } = {
    'Rajasthan': {
      state: 'Rajasthan',
      weather,
      temperature,
      suggestions: [
        'Light cotton kurtas and dhotis',
        'Bright colored turbans',
        'Comfortable mojris',
        'Loose-fitting traditional wear'
      ],
      traditionalOutfits: [
        'Cotton kurta with dhoti',
        'Rajasthani angrakha',
        'Bandhani print kurtas',
        'Traditional pagri (turban)'
      ],
      modernOutfits: [
        'Linen shirts with cotton pants',
        'Lightweight kurtas',
        'Cotton t-shirts with comfortable bottoms'
      ]
    },
    'Kerala': {
      state: 'Kerala',
      weather,
      temperature,
      suggestions: [
        'Light cotton mundu and shirt',
        'Comfortable sandals',
        'Breathable fabrics',
        'Traditional white and cream colors'
      ],
      traditionalOutfits: [
        'Mundu with white shirt',
        'Kerala saree (kasavu)',
        'Simple cotton kurtas',
        'Traditional gold jewelry'
      ],
      modernOutfits: [
        'Cotton shirts with comfortable pants',
        'Light kurtas',
        'Breathable t-shirts'
      ]
    },
    'Punjab': {
      state: 'Punjab',
      weather,
      temperature,
      suggestions: [
        'Comfortable kurtas and pajamas',
        'Traditional phulkari work',
        'Sturdy footwear',
        'Layered clothing for temperature changes'
      ],
      traditionalOutfits: [
        'Kurta with pajama',
        'Phulkari dupatta',
        'Traditional jutti shoes',
        'Punjabi suits'
      ],
      modernOutfits: [
        'Cotton shirts with comfortable pants',
        'Light kurtas',
        'Casual t-shirts with jeans'
      ]
    },
    'Maharashtra': {
      state: 'Maharashtra',
      weather,
      temperature,
      suggestions: [
        'Cotton kurtas and dhotis',
        'Comfortable footwear',
        'Light fabrics for humidity',
        'Traditional Maharashtrian attire'
      ],
      traditionalOutfits: [
        'Dhoti with kurta',
        'Nauvari saree',
        'Traditional pheta (turban)',
        'Kolhapuri chappals'
      ],
      modernOutfits: [
        'Cotton shirts with comfortable pants',
        'Light kurtas',
        'Casual wear for urban areas'
      ]
    },
    'Tamil Nadu': {
      state: 'Tamil Nadu',
      weather,
      temperature,
      suggestions: [
        'Light cotton veshti and shirt',
        'Comfortable sandals',
        'Traditional white and cream',
        'Breathable fabrics'
      ],
      traditionalOutfits: [
        'Veshti with white shirt',
        'Kanjeevaram saree',
        'Traditional gold jewelry',
        'Simple cotton kurtas'
      ],
      modernOutfits: [
        'Cotton shirts with comfortable pants',
        'Light kurtas',
        'Casual t-shirts'
      ]
    },
    'West Bengal': {
      state: 'West Bengal',
      weather,
      temperature,
      suggestions: [
        'Cotton kurtas and dhotis',
        'Comfortable footwear',
        'Light fabrics for humidity',
        'Traditional Bengali attire'
      ],
      traditionalOutfits: [
        'Dhoti with kurta',
        'Bengali saree',
        'Traditional gold jewelry',
        'Simple cotton kurtas'
      ],
      modernOutfits: [
        'Cotton shirts with comfortable pants',
        'Light kurtas',
        'Casual wear for urban areas'
      ]
    },
    'Gujarat': {
      state: 'Gujarat',
      weather,
      temperature,
      suggestions: [
        'Light cotton kurtas and dhotis',
        'Traditional bandhani prints',
        'Comfortable mojris',
        'Bright and colorful attire'
      ],
      traditionalOutfits: [
        'Kurta with dhoti',
        'Bandhani saree',
        'Traditional chaniya choli',
        'Mojri shoes'
      ],
      modernOutfits: [
        'Cotton shirts with comfortable pants',
        'Light kurtas',
        'Casual t-shirts with jeans'
      ]
    },
    'Karnataka': {
      state: 'Karnataka',
      weather,
      temperature,
      suggestions: [
        'Cotton kurtas and dhotis',
        'Comfortable sandals',
        'Traditional Mysore silk',
        'Light and breathable fabrics'
      ],
      traditionalOutfits: [
        'Dhoti with kurta',
        'Mysore silk saree',
        'Traditional gold jewelry',
        'Simple cotton kurtas'
      ],
      modernOutfits: [
        'Cotton shirts with comfortable pants',
        'Light kurtas',
        'Casual wear for IT hubs'
      ]
    }
  }

  return suggestions[state] || {
    state,
    weather,
    temperature,
    suggestions: [
      'Light cotton kurtas',
      'Comfortable traditional wear',
      'Breathable fabrics',
      'Appropriate footwear'
    ],
    traditionalOutfits: [
      'Cotton kurta with comfortable bottoms',
      'Traditional saree or dhoti',
      'Simple and elegant accessories'
    ],
    modernOutfits: [
      'Cotton shirts with comfortable pants',
      'Light kurtas',
      'Casual t-shirts'
    ]
  }
}

export const getStateFromLocation = (location: string): string => {
  const stateMap: { [key: string]: string } = {
    'mumbai': 'Maharashtra',
    'delhi': 'Delhi',
    'bangalore': 'Karnataka',
    'chennai': 'Tamil Nadu',
    'kolkata': 'West Bengal',
    'hyderabad': 'Telangana',
    'pune': 'Maharashtra',
    'ahmedabad': 'Gujarat',
    'jaipur': 'Rajasthan',
    'kochi': 'Kerala',
    'chandigarh': 'Punjab',
    'bhopal': 'Madhya Pradesh',
    'lucknow': 'Uttar Pradesh',
    'patna': 'Bihar',
    'bhubaneswar': 'Odisha',
    'guwahati': 'Assam',
    'shimla': 'Himachal Pradesh',
    'srinagar': 'Jammu and Kashmir',
    'gangtok': 'Sikkim',
    'itanagar': 'Arunachal Pradesh',
    'aizawl': 'Mizoram',
    'kohima': 'Nagaland',
    'imphal': 'Manipur',
    'agartala': 'Tripura',
    'shillong': 'Meghalaya',
    'panaji': 'Goa',
    'port blair': 'Andaman and Nicobar Islands',
    'kavaratti': 'Lakshadweep',
    'daman': 'Daman and Diu',
    'silvassa': 'Dadra and Nagar Haveli',
    'pondicherry': 'Puducherry'
  }

  return stateMap[location.toLowerCase()] || 'Maharashtra'
}
