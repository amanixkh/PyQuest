# Educational content for PyQuest stored as simple Python lists and dictionaries.
# No database is used so the code stays beginner-friendly and easy to explain.

UNITS = [
    {
        "id": 1,
        "number": 1,
        "title": "Python Basics",
        "description": "Learn what Python is, how print() works, and how to display output.",
        "lessons": [
            {
                "id": 1,
                "unitId": 1,
                "number": 1,
                "title": "Hello, Python!",
                "description": "Write your first Python statement using print().",
                "xpReward": 20,
                "explanation": "Python is a popular, beginner-friendly programming language. The print() function displays text or numbers on the screen. Text must be inside quotes like \"Hello World\".",
                "codeExample": 'print("Hello World")\nprint("Welcome to PyQuest!")',
                "questions": [
                    {
                        "id": "q1_1_1",
                        "type": "multiple_choice",
                        "prompt": "Which function is used to display text on the screen in Python?",
                        "code": "",
                        "options": ["echo()", "print()", "show()", "display()"],
                        "answer": "print()",
                        "explanation": "In Python, the built-in print() function outputs text or values to the screen."
                    },
                    {
                        "id": "q1_1_2",
                        "type": "fill_blank",
                        "prompt": "Complete the code to print \"Hello World\":",
                        "code": '_____("Hello World")',
                        "options": ["print", "write", "say", "log"],
                        "answer": "print",
                        "explanation": "Type print before the parentheses to call the print() function."
                    },
                    {
                        "id": "q1_1_3",
                        "type": "true_false",
                        "prompt": "True or False: Text inside print() must be wrapped in quotes.",
                        "code": 'print("Python is fun")',
                        "options": ["True", "False"],
                        "answer": "True",
                        "explanation": "Text (strings) in Python must be surrounded by single ('') or double (\"\") quotes."
                    }
                ]
            },
            {
                "id": 2,
                "unitId": 1,
                "number": 2,
                "title": "Basic Syntax & Output",
                "description": "Practice printing numbers, multiple lines, and avoiding syntax errors.",
                "xpReward": 20,
                "explanation": "Python executes code line by line from top to bottom. You can print numbers directly without quotes, or print multiple lines using separate print() statements.",
                "codeExample": 'print("My age is:")\nprint(20)',
                "questions": [
                    {
                        "id": "q1_2_1",
                        "type": "predict_output",
                        "prompt": "What will this Python code output?",
                        "code": 'print("Py" + "Quest")',
                        "options": ["Py Quest", "PyQuest", "Py+Quest", "Error"],
                        "answer": "PyQuest",
                        "explanation": "Using + between two strings joins them together without adding a space."
                    },
                    {
                        "id": "q1_2_2",
                        "type": "arrange_blocks",
                        "prompt": "Arrange the code blocks to print \"Start\" then \"Finish\":",
                        "code": "",
                        "options": ['print("Finish")', 'print("Start")'],
                        "answer": ['print("Start")', 'print("Finish")'],
                        "explanation": "Python runs code from top to bottom, so print(\"Start\") must come first."
                    },
                    {
                        "id": "q1_2_3",
                        "type": "multiple_choice",
                        "prompt": "Which line of Python code is written correctly?",
                        "code": "",
                        "options": [
                            'print("Hello")',
                            'Print("Hello")',
                            'print(Hello)',
                            'print "Hello"'
                        ],
                        "answer": 'print("Hello")',
                        "explanation": "Python is case-sensitive (lowercase print) and requires parentheses and quotes around text."
                    }
                ]
            }
        ]
    },
    {
        "id": 2,
        "number": 2,
        "title": "Variables and Data Types",
        "description": "Store data in variables using strings, integers, floats, and booleans.",
        "lessons": [
            {
                "id": 3,
                "unitId": 2,
                "number": 3,
                "title": "Creating Variables",
                "description": "Learn how to store values in named containers called variables.",
                "xpReward": 20,
                "explanation": "A variable stores a value so you can use it later. You create one using the = sign, like name = \"Ali\" or age = 20.",
                "codeExample": 'name = "Ali"\nage = 20\nprint(name)\nprint(age)',
                "questions": [
                    {
                        "id": "q2_1_1",
                        "type": "fill_blank",
                        "prompt": "Create a variable called score with the value 100:",
                        "code": "score _____ 100",
                        "options": ["=", "==", ":", "->"],
                        "answer": "=",
                        "explanation": "In Python, a single equals sign (=) assigns a value to a variable."
                    },
                    {
                        "id": "q2_1_2",
                        "type": "predict_output",
                        "prompt": "What will be printed?",
                        "code": 'city = "Cairo"\nprint(city)',
                        "options": ["city", "Cairo", '"city"', "Nothing"],
                        "answer": "Cairo",
                        "explanation": "When printing a variable without quotes, Python prints the value stored inside it."
                    },
                    {
                        "id": "q2_1_3",
                        "type": "true_false",
                        "prompt": "True or False: A variable name can start with a number (like 1name).",
                        "code": "",
                        "options": ["True", "False"],
                        "answer": "False",
                        "explanation": "Python variable names must start with a letter or underscore (_), never a number."
                    }
                ]
            },
            {
                "id": 4,
                "unitId": 2,
                "number": 4,
                "title": "Strings, Numbers & Booleans",
                "description": "Understand the four core Python data types.",
                "xpReward": 20,
                "explanation": "Python has four basic data types: Strings (text like \"Ali\"), Integers (whole numbers like 20), Floats (decimals like 3.14), and Booleans (True or False).",
                "codeExample": 'name = "Sara"      # String\nage = 21           # Integer\ngpa = 3.8          # Float\nis_student = True  # Boolean',
                "questions": [
                    {
                        "id": "q2_2_1",
                        "type": "multiple_choice",
                        "prompt": "Which data type is the value 3.5?",
                        "code": "price = 3.5",
                        "options": ["Integer", "Float", "String", "Boolean"],
                        "answer": "Float",
                        "explanation": "Numbers with a decimal point are called floats (floating-point numbers)."
                    },
                    {
                        "id": "q2_2_2",
                        "type": "multiple_choice",
                        "prompt": "What are the only two possible Boolean values in Python?",
                        "code": "",
                        "options": [
                            "Yes and No",
                            "1 and 2",
                            "True and False",
                            "On and Off"
                        ],
                        "answer": "True and False",
                        "explanation": "Booleans represent truth values: True or False (with capital T and F)."
                    },
                    {
                        "id": "q2_2_3",
                        "type": "arrange_blocks",
                        "prompt": "Arrange the blocks to define a name and print it:",
                        "code": "",
                        "options": ["print(name)", 'name = "Omar"'],
                        "answer": ['name = "Omar"', "print(name)"],
                        "explanation": "You must create the variable name before you can print it."
                    }
                ]
            }
        ]
    },
    {
        "id": 3,
        "number": 3,
        "title": "Operators",
        "description": "Perform math, compare values, and combine conditions.",
        "lessons": [
            {
                "id": 5,
                "unitId": 3,
                "number": 5,
                "title": "Arithmetic Operators",
                "description": "Add, subtract, multiply, and divide numbers in Python.",
                "xpReward": 20,
                "explanation": "Python supports standard math operators: + (add), - (subtract), * (multiply), / (divide), and % (remainder).",
                "codeExample": "x = 10\ny = 5\nprint(x + y)  # 15\nprint(x * y)  # 50",
                "questions": [
                    {
                        "id": "q3_1_1",
                        "type": "predict_output",
                        "prompt": "What does this code print?",
                        "code": "x = 10\ny = 5\nprint(x + y)",
                        "options": ["105", "15", "5", "50"],
                        "answer": "15",
                        "explanation": "10 + 5 equals 15."
                    },
                    {
                        "id": "q3_1_2",
                        "type": "fill_blank",
                        "prompt": "Use the multiplication operator to multiply 4 by 3:",
                        "code": "print(4 _____ 3)",
                        "options": ["*", "x", "+", "/"],
                        "answer": "*",
                        "explanation": "In Python, the asterisk (*) is used for multiplication."
                    },
                    {
                        "id": "q3_1_3",
                        "type": "predict_output",
                        "prompt": "What is the remainder of 10 % 3?",
                        "code": "print(10 % 3)",
                        "options": ["3", "1", "0", "3.33"],
                        "answer": "1",
                        "explanation": "The modulo operator (%) returns the remainder after division. 10 divided by 3 is 3 with a remainder of 1."
                    }
                ]
            },
            {
                "id": 6,
                "unitId": 3,
                "number": 6,
                "title": "Comparison & Logical Operators",
                "description": "Compare values using ==, >, < and combine them with and / or.",
                "xpReward": 20,
                "explanation": "Comparison operators like == (equal to), != (not equal), > (greater than), and < (less than) return True or False. Logical operators (and, or, not) combine conditions.",
                "codeExample": "a = 8\nb = 5\nprint(a > b)             # True\nprint(a > 5 and b < 10)  # True",
                "questions": [
                    {
                        "id": "q3_2_1",
                        "type": "predict_output",
                        "prompt": "What will this code output?",
                        "code": "print(5 == 5)",
                        "options": ["5", "True", "False", "Error"],
                        "answer": "True",
                        "explanation": "== checks if two values are equal. Since 5 equals 5, it returns True."
                    },
                    {
                        "id": "q3_2_2",
                        "type": "true_false",
                        "prompt": "True or False: (10 > 5) and (2 > 8) evaluates to True.",
                        "code": "print(10 > 5 and 2 > 8)",
                        "options": ["True", "False"],
                        "answer": "False",
                        "explanation": "With 'and', BOTH conditions must be True. Since 2 > 8 is False, the whole expression is False."
                    },
                    {
                        "id": "q3_2_3",
                        "type": "multiple_choice",
                        "prompt": "Which operator checks if two values are NOT equal?",
                        "code": "",
                        "options": ["<>", "!=", "==", "not="],
                        "answer": "!=",
                        "explanation": "In Python, != means 'not equal to'."
                    }
                ]
            }
        ]
    },
    {
        "id": 4,
        "number": 4,
        "title": "Conditional Statements",
        "description": "Make decisions in your programs using if, elif, and else.",
        "lessons": [
            {
                "id": 7,
                "unitId": 4,
                "number": 7,
                "title": "Using if and else",
                "description": "Run different code depending on whether a condition is True or False.",
                "xpReward": 20,
                "explanation": "An if statement runs indented code only when its condition is True. Otherwise, the else block runs. Remember the colon (:) and indentation!",
                "codeExample": 'age = 18\nif age >= 18:\n    print("Adult")\nelse:\n    print("Young")',
                "questions": [
                    {
                        "id": "q4_1_1",
                        "type": "predict_output",
                        "prompt": "What will this code print?",
                        "code": 'age = 16\nif age >= 18:\n    print("Adult")\nelse:\n    print("Young")',
                        "options": ["Adult", "Young", "16", "Nothing"],
                        "answer": "Young",
                        "explanation": "16 is not >= 18, so the if condition is False and the else block prints \"Young\"."
                    },
                    {
                        "id": "q4_1_2",
                        "type": "fill_blank",
                        "prompt": "Complete the if statement syntax:",
                        "code": 'if score > 50_____\n    print("Passed")',
                        "options": [":", ";", "{", "then"],
                        "answer": ":",
                        "explanation": "Every if, elif, and else line in Python must end with a colon (:)."
                    },
                    {
                        "id": "q4_1_3",
                        "type": "true_false",
                        "prompt": "True or False: Python uses indentation (spaces) to group code inside an if block.",
                        "code": "",
                        "options": ["True", "False"],
                        "answer": "True",
                        "explanation": "Python relies on indentation (usually 4 spaces) to define which lines belong inside the if block."
                    }
                ]
            },
            {
                "id": 8,
                "unitId": 4,
                "number": 8,
                "title": "Multiple Choices with elif",
                "description": "Check several conditions in order using elif.",
                "xpReward": 20,
                "explanation": "elif (short for 'else if') lets you check additional conditions if the first if condition was False.",
                "codeExample": 'grade = 85\nif grade >= 90:\n    print("A")\nelif grade >= 80:\n    print("B")\nelse:\n    print("C")',
                "questions": [
                    {
                        "id": "q4_2_1",
                        "type": "predict_output",
                        "prompt": "What will be printed for temp = 25?",
                        "code": 'temp = 25\nif temp > 30:\n    print("Hot")\nelif temp > 20:\n    print("Warm")\nelse:\n    print("Cold")',
                        "options": ["Hot", "Warm", "Cold", "Warm Cold"],
                        "answer": "Warm",
                        "explanation": "25 > 30 is False, so Python checks elif 25 > 20 which is True and prints \"Warm\"."
                    },
                    {
                        "id": "q4_2_2",
                        "type": "multiple_choice",
                        "prompt": "What does 'elif' stand for in Python?",
                        "code": "",
                        "options": ["end if", "else if", "equal if", "every if"],
                        "answer": "else if",
                        "explanation": "elif is short for 'else if', used to test another condition."
                    },
                    {
                        "id": "q4_2_3",
                        "type": "arrange_blocks",
                        "prompt": "Arrange the blocks to build a valid if/else check:",
                        "code": "",
                        "options": ['    print("Zero")', "else:", "if x == 0:", '    print("Not Zero")'],
                        "answer": ["if x == 0:", '    print("Zero")', "else:", '    print("Not Zero")'],
                        "explanation": "Start with if, then its indented print, then else:, then its indented print."
                    }
                ]
            }
        ]
    },
    {
        "id": 5,
        "number": 5,
        "title": "Loops",
        "description": "Repeat actions automatically using for loops, while loops, and range().",
        "lessons": [
            {
                "id": 9,
                "unitId": 5,
                "number": 9,
                "title": "for Loops & range()",
                "description": "Repeat code a specific number of times with for and range().",
                "xpReward": 20,
                "explanation": "A for loop repeats code for each item in a sequence. range(5) generates numbers 0, 1, 2, 3, 4 (5 numbers total, starting from 0).",
                "codeExample": "for i in range(5):\n    print(i)",
                "questions": [
                    {
                        "id": "q5_1_1",
                        "type": "predict_output",
                        "prompt": "What numbers does range(3) generate?",
                        "code": "for i in range(3):\n    print(i)",
                        "options": ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "1, 2"],
                        "answer": "0, 1, 2",
                        "explanation": "range(3) starts at 0 and stops before 3, producing 0, 1, 2."
                    },
                    {
                        "id": "q5_1_2",
                        "type": "fill_blank",
                        "prompt": "Complete the for loop to repeat 4 times:",
                        "code": 'for i in _____(4):\n    print("Hi")',
                        "options": ["range", "repeat", "loop", "count"],
                        "answer": "range",
                        "explanation": "range(4) creates a sequence of 4 numbers (0 to 3) for the loop."
                    },
                    {
                        "id": "q5_1_3",
                        "type": "true_false",
                        "prompt": "True or False: range(5) includes the number 5.",
                        "code": "",
                        "options": ["True", "False"],
                        "answer": "False",
                        "explanation": "range(n) always stops at n - 1, so range(5) goes from 0 to 4."
                    }
                ]
            },
            {
                "id": 10,
                "unitId": 5,
                "number": 10,
                "title": "while Loops",
                "description": "Keep repeating code as long as a condition remains True.",
                "xpReward": 20,
                "explanation": "A while loop runs as long as its condition is True. Always make sure the condition eventually becomes False so the loop stops!",
                "codeExample": "count = 1\nwhile count <= 3:\n    print(count)\n    count = count + 1",
                "questions": [
                    {
                        "id": "q5_2_1",
                        "type": "predict_output",
                        "prompt": "How many times will \"Hello\" be printed?",
                        "code": 'n = 0\nwhile n < 2:\n    print("Hello")\n    n = n + 1',
                        "options": ["1", "2", "3", "Forever"],
                        "answer": "2",
                        "explanation": "It prints when n is 0 and when n is 1. When n becomes 2, n < 2 is False and the loop stops."
                    },
                    {
                        "id": "q5_2_2",
                        "type": "multiple_choice",
                        "prompt": "What happens if a while loop condition never becomes False?",
                        "code": "",
                        "options": [
                            "It runs once",
                            "It skips the loop",
                            "It creates an infinite loop",
                            "Python deletes the variable"
                        ],
                        "answer": "It creates an infinite loop",
                        "explanation": "If the condition stays True forever, the loop repeats endlessly (an infinite loop)."
                    },
                    {
                        "id": "q5_2_3",
                        "type": "arrange_blocks",
                        "prompt": "Arrange the blocks to count from 1 to 2:",
                        "code": "",
                        "options": ["    print(x)", "while x <= 2:", "    x = x + 1", "x = 1"],
                        "answer": ["x = 1", "while x <= 2:", "    print(x)", "    x = x + 1"],
                        "explanation": "First initialize x = 1, then start the while loop, print x, and increment x."
                    }
                ]
            }
        ]
    },
    {
        "id": 6,
        "number": 6,
        "title": "Lists",
        "description": "Store multiple items in one variable, access by index, and use append().",
        "lessons": [
            {
                "id": 11,
                "unitId": 6,
                "number": 11,
                "title": "Creating & Accessing Lists",
                "description": "Group items inside square brackets [] and access them by index.",
                "xpReward": 20,
                "explanation": "A list holds multiple items in order inside square brackets []. Indexing starts at 0, so the first item is at index 0.",
                "codeExample": 'fruits = ["Apple", "Banana", "Cherry"]\nprint(fruits[0])  # Apple\nprint(fruits[1])  # Banana',
                "questions": [
                    {
                        "id": "q6_1_1",
                        "type": "predict_output",
                        "prompt": "What will this code print?",
                        "code": 'colors = ["Red", "Green", "Blue"]\nprint(colors[0])',
                        "options": ["Red", "Green", "Blue", "0"],
                        "answer": "Red",
                        "explanation": "List indexing starts at 0, so colors[0] is the first item: \"Red\"."
                    },
                    {
                        "id": "q6_1_2",
                        "type": "multiple_choice",
                        "prompt": "Which brackets are used to create a Python list?",
                        "code": "",
                        "options": ["( )", "{ }", "[ ]", "< >"],
                        "answer": "[ ]",
                        "explanation": "Lists in Python are created using square brackets [ ]."
                    },
                    {
                        "id": "q6_1_3",
                        "type": "true_false",
                        "prompt": "True or False: In Python, the index of the second item in a list is 2.",
                        "code": "",
                        "options": ["True", "False"],
                        "answer": "False",
                        "explanation": "Because indexing starts at 0, the first item is index 0 and the second item is index 1."
                    }
                ]
            },
            {
                "id": 12,
                "unitId": 6,
                "number": 12,
                "title": "Modifying Lists with append()",
                "description": "Add new items to a list and check its length with len().",
                "xpReward": 20,
                "explanation": "Use .append(item) to add a new item to the end of a list. Use len(my_list) to find out how many items are in the list.",
                "codeExample": 'fruits = ["Apple", "Banana"]\nfruits.append("Orange")\nprint(len(fruits))  # 3',
                "questions": [
                    {
                        "id": "q6_2_1",
                        "type": "fill_blank",
                        "prompt": "Add \"Orange\" to the end of the fruits list:",
                        "code": 'fruits = ["Apple", "Banana"]\nfruits._____("Orange")',
                        "options": ["append", "add", "push", "insert"],
                        "answer": "append",
                        "explanation": "The append() method adds an item to the end of a list."
                    },
                    {
                        "id": "q6_2_2",
                        "type": "predict_output",
                        "prompt": "What does len(nums) return?",
                        "code": "nums = [10, 20, 30, 40]\nprint(len(nums))",
                        "options": ["3", "4", "40", "100"],
                        "answer": "4",
                        "explanation": "len() returns the total number of items in the list, which is 4."
                    },
                    {
                        "id": "q6_2_3",
                        "type": "arrange_blocks",
                        "prompt": "Arrange the blocks to create a list, add \"Cat\", and print the list:",
                        "code": "",
                        "options": ['pets.append("Cat")', "print(pets)", 'pets = ["Dog"]'],
                        "answer": ['pets = ["Dog"]', 'pets.append("Cat")', "print(pets)"],
                        "explanation": "First create the list, then append \"Cat\", then print the updated list."
                    }
                ]
            }
        ]
    },
    {
        "id": 7,
        "number": 7,
        "title": "Functions",
        "description": "Write reusable blocks of code with def, parameters, and return.",
        "lessons": [
            {
                "id": 13,
                "unitId": 7,
                "number": 13,
                "title": "Defining Functions",
                "description": "Create your own reusable functions using def.",
                "xpReward": 20,
                "explanation": "A function is a reusable block of code defined with the def keyword. You run it by calling its name followed by parentheses ().",
                "codeExample": 'def say_hello():\n    print("Hello!")\n\nsay_hello()',
                "questions": [
                    {
                        "id": "q7_1_1",
                        "type": "fill_blank",
                        "prompt": "Use the keyword that defines a function in Python:",
                        "code": '_____ welcome():\n    print("Welcome!")',
                        "options": ["def", "func", "function", "define"],
                        "answer": "def",
                        "explanation": "Python uses the short keyword def to define a function."
                    },
                    {
                        "id": "q7_1_2",
                        "type": "true_false",
                        "prompt": "True or False: Defining a function automatically runs the code inside it.",
                        "code": "",
                        "options": ["True", "False"],
                        "answer": "False",
                        "explanation": "A function only runs when you call it by its name, like welcome()."
                    },
                    {
                        "id": "q7_1_3",
                        "type": "arrange_blocks",
                        "prompt": "Arrange the blocks to define and call a function:",
                        "code": "",
                        "options": ["greet()", '    print("Hi!")', "def greet():"],
                        "answer": ["def greet():", '    print("Hi!")', "greet()"],
                        "explanation": "First define the function with def, indent its body, and then call greet()."
                    }
                ]
            },
            {
                "id": 14,
                "unitId": 7,
                "number": 14,
                "title": "Parameters & Return Values",
                "description": "Pass inputs into functions and send results back with return.",
                "xpReward": 20,
                "explanation": "Parameters are inputs inside the function parentheses. The return keyword sends a value back from the function to where it was called.",
                "codeExample": 'def greet(name):\n    return "Hello " + name\n\nmessage = greet("Ali")\nprint(message)',
                "questions": [
                    {
                        "id": "q7_2_1",
                        "type": "predict_output",
                        "prompt": "What will this code output?",
                        "code": 'def greet(name):\n    return "Hello " + name\n\nprint(greet("Lina"))',
                        "options": ["Hello name", "Hello Lina", "greet(Lina)", "None"],
                        "answer": "Hello Lina",
                        "explanation": "The argument \"Lina\" is passed into the parameter name, returning \"Hello Lina\"."
                    },
                    {
                        "id": "q7_2_2",
                        "type": "multiple_choice",
                        "prompt": "Which keyword sends a value back from a function?",
                        "code": "",
                        "options": ["send", "output", "return", "give"],
                        "answer": "return",
                        "explanation": "The return keyword exits the function and sends a result back to the caller."
                    },
                    {
                        "id": "q7_2_3",
                        "type": "predict_output",
                        "prompt": "What does add(3, 4) return?",
                        "code": "def add(a, b):\n    return a + b\n\nprint(add(3, 4))",
                        "options": ["34", "7", "a + b", "12"],
                        "answer": "7",
                        "explanation": "a is 3 and b is 4, so return a + b returns 7."
                    }
                ]
            }
        ]
    }
]

ACHIEVEMENTS = [
    {
        "id": "first_lesson",
        "title": "First Lesson",
        "description": "Complete your very first Python lesson.",
        "condition": "Complete 1 lesson",
        "icon": "Sparkles",
        "type": "lessons_count",
        "target": 1
    },
    {
        "id": "python_beginner",
        "title": "Python Beginner",
        "description": "Complete Unit 1: Python Basics.",
        "condition": "Complete Unit 1",
        "icon": "Terminal",
        "type": "unit_completed",
        "target": 1
    },
    {
        "id": "xp_100",
        "title": "100 XP Club",
        "description": "Earn a total of 100 XP through lessons and quizzes.",
        "condition": "Reach 100 XP",
        "icon": "Zap",
        "type": "xp",
        "target": 100
    },
    {
        "id": "streak_3",
        "title": "3-Day Streak",
        "description": "Practice Python for 3 consecutive days.",
        "condition": "Reach a 3-day streak",
        "icon": "Flame",
        "type": "streak",
        "target": 3
    },
    {
        "id": "loop_master",
        "title": "Loop Master",
        "description": "Master for loops, while loops, and range() in Unit 5.",
        "condition": "Complete Unit 5",
        "icon": "Repeat",
        "type": "unit_completed",
        "target": 5
    },
    {
        "id": "function_explorer",
        "title": "Function Explorer",
        "description": "Complete Unit 7 and build your own Python functions.",
        "condition": "Complete Unit 7",
        "icon": "Code2",
        "type": "unit_completed",
        "target": 7
    },
    {
        "id": "python_champion",
        "title": "Python Champion",
        "description": "Complete all 14 lessons across all 7 Python units!",
        "condition": "Complete all 14 lessons",
        "icon": "Trophy",
        "type": "lessons_count",
        "target": 14
    }
]
