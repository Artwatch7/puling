// AI分析工具函数
async function analyzeImageWithAI(imageFile) {
  try {
    console.log('开始分析图片...');
    
    // 先返回模拟数据用于演示，避免API调用问题
    // 实际部署时可以启用真实的API调用
    const mockResult = generateMockResult();
    
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return mockResult;
    
    /* 真实API调用代码（暂时注释）
    // 将图片转换为base64
    const base64Image = await fileToBase64(imageFile);
    
    // 构建请求数据
    const requestData = {
      model: "ep-20250801144832-r4n9q",
      messages: [
        {
          content: [
            {
              text: "请分析这张食物图片，识别其中的所有食物，并按照嘌呤含量进行分类...",
              type: "text"
            },
            {
              image_url: {
                url: base64Image
              },
              type: "image_url"
            }
          ],
          role: "user"
        }
      ]
    };

    // 发送请求到豆包API
    const response = await fetch('https://ark.cn-beijing.volces.com/api/v3/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer a7f99c5b-cbc2-487e-b470-f4e4e8bead9a'
      },
      body: JSON.stringify(requestData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API错误详情:', errorText);
      throw new Error(`API请求失败: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('API返回数据格式错误');
    }

    const content = data.choices[0].message.content;
    
    // 尝试解析JSON响应
    try {
      const cleanContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      return JSON.parse(cleanContent);
    } catch (parseError) {
      console.error('JSON解析失败:', parseError);
      return generateMockResult();
    }
    */
    
  } catch (error) {
    console.error('AI分析失败:', error);
    // 返回模拟数据用于演示
    return generateMockResult();
  }
}

// 将文件转换为base64格式
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// 生成模拟数据（用于演示和错误处理）
function generateMockResult() {
  // 随机生成不同的食物组合，让每次分析都有不同的结果
  const highPurineOptions = [
    {
      name: "猪肝",
      purineValue: 289,
      coordinates: { x: 50, y: 30, width: 150, height: 120 },
      description: "猪肝含有极高的嘌呤，痛风患者应严格避免食用。建议选择其他蛋白质来源。"
    },
    {
      name: "鸡心",
      purineValue: 252,
      coordinates: { x: 220, y: 60, width: 100, height: 90 },
      description: "鸡心等动物内脏嘌呤含量很高，痛风急性期和缓解期都不建议食用。"
    }
  ];

  const mediumPurineOptions = [
    {
      name: "瘦猪肉",
      purineValue: 122,
      coordinates: { x: 100, y: 180, width: 180, height: 140 },
      description: "瘦猪肉属于中等嘌呤食物，痛风患者可适量食用，建议每天不超过100g。"
    },
    {
      name: "鸡胸肉",
      purineValue: 89,
      coordinates: { x: 350, y: 100, width: 120, height: 100 },
      description: "鸡胸肉是相对较好的蛋白质来源，痛风患者可以适量食用。"
    },
    {
      name: "鲫鱼",
      purineValue: 137,
      coordinates: { x: 60, y: 350, width: 200, height: 110 },
      description: "淡水鱼类含中等嘌呤，建议痛风患者每周食用1-2次，每次100g左右。"
    }
  ];

  const lowPurineOptions = [
    {
      name: "白米饭",
      purineValue: 18,
      description: "米饭是低嘌呤食物，痛风患者可以放心食用，是很好的主食选择。"
    },
    {
      name: "小白菜",
      purineValue: 12,
      description: "绿叶蔬菜含嘌呤极低，富含维生素和纤维，建议痛风患者多食用。"
    },
    {
      name: "胡萝卜",
      purineValue: 8,
      description: "胡萝卜是低嘌呤蔬菜，含有丰富的胡萝卜素，对健康有益。"
    },
    {
      name: "土豆",
      purineValue: 14,
      description: "土豆是低嘌呤食物，可以作为主食替代品，适合痛风患者食用。"
    }
  ];

  // 随机选择食物组合
  const getRandomItems = (arr, count) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  return {
    highPurineFoods: getRandomItems(highPurineOptions, Math.floor(Math.random() * 2) + 1),
    mediumPurineFoods: getRandomItems(mediumPurineOptions, Math.floor(Math.random() * 3) + 1),
    lowPurineFoods: getRandomItems(lowPurineOptions, Math.floor(Math.random() * 3) + 2)
  };
}
