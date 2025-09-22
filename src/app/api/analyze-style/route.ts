import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    console.log('Analyze-style API called')
    
    // Get the uploaded file
    const formData = await request.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    console.log('File received:', file.name, file.type, file.size)

    // Mock analysis for testing - generate different results based on file name
    const fileName = file.name.toLowerCase()
    let mockResult
    
    if (fileName.includes('dark') || fileName.includes('brown')) {
      mockResult = {
        skinTone: "Dark",
        height: "Tall", 
        bodyType: "Slim",
        suggestions: [
          "Bright colored kurtas and sarees",
          "White and light colored ethnic wear",
          "Vibrant Anarkali dresses",
          "Gold and silver accessories",
          "Contrasting Indo-Western outfits"
        ]
      }
    } else if (fileName.includes('fair') || fileName.includes('light')) {
      mockResult = {
        skinTone: "Fair",
        height: "Medium", 
        bodyType: "Average",
        suggestions: [
          "Pastel colored kurtas",
          "Soft pink and blue sarees",
          "Elegant Anarkali dresses",
          "Pearl and silver jewelry",
          "Classic white cotton kurtas"
        ]
      }
    } else {
      mockResult = {
        skinTone: "Wheatish",
        height: "Medium", 
        bodyType: "Average",
        suggestions: [
          "Earth tone kurtas and sarees",
          "Warm colored ethnic wear",
          "Cream and beige traditional outfits",
          "Copper and brass accessories",
          "Indo-Western fusion styles"
        ]
      }
    }

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    console.log('Returning mock result:', mockResult)
    return NextResponse.json(mockResult, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      }
    })
  } catch (error) {
    console.error('Error in analyze-style API:', error)
    return NextResponse.json(
      { error: 'Failed to analyze image' },
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        }
      }
    )
  }
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    }
  })
}
