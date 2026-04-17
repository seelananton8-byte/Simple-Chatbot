const today = new Date().toLocaleDateString("en-US", {
  month: "long",
  day: "numeric"
})

export const chatMessages = [
  {
    id: 1,
    message: 'Hello Chatbot',
    sender: 'user'
  },
  {
    id: 2,
    message: 'Hello! How can I help you?',
    sender: 'robot'
  },
  {
    id: 3,
    message: 'Can you get me todays date?',
    sender: 'user'
  },
  {
    id: 4,
    message: `Today is ${today}`,
    sender: 'robot'
  },
  {
   id: 5,
   message: 'Who is known as the Chase Master in cricket?',
   sender: 'user'
  },
  {
    id: 6,
    message: 'Virat Kohli is widely known as the Chase Master due to his incredible performance in run chases.',
    sender: 'robot'
  },
  {
    id: 7,
    message: 'Who is known as Mr. 360 in cricket?',
    sender: 'user'
  },
  {
    id: 8,
    message: 'AB de Villiers is called Mr. 360 for his ability to play shots all around the ground.',
    sender: 'robot'
  }
]