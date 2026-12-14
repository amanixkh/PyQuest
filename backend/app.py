import os
import random
from flask import Flask, jsonify, request
from flask_cors import CORS
from questions import UNITS, ACHIEVEMENTS

app = Flask(__name__)
CORS(app, origins=os.environ.get("ALLOWED_ORIGINS", "*").split(","))


def hide_answer(q):
    return {
        "id": q["id"],
        "type": q["type"],
        "prompt": q["prompt"],
        "code": q["code"],
        "options": q["options"],
    }


def find_lesson(lesson_id):
    for unit in UNITS:
        for lesson in unit["lessons"]:
            if lesson["id"] == lesson_id:
                return lesson, unit
    return None, None


def find_question(question_id):
    for unit in UNITS:
        for lesson in unit["lessons"]:
            for question in lesson["questions"]:
                if question["id"] == question_id:
                    return question
    return None


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({"status": "ok", "message": "PyQuest Flask backend is running!"})


@app.route("/api/lessons", methods=["GET"])
def get_lessons():
    units_list = []
    for unit in UNITS:
        lessons_list = []
        for lesson in unit["lessons"]:
            lessons_list.append({
                "id": lesson["id"],
                "unitId": lesson["unitId"],
                "number": lesson["number"],
                "title": lesson["title"],
                "description": lesson["description"],
                "xpReward": lesson["xpReward"],
                "questionCount": len(lesson["questions"]),
            })
        units_list.append({
            "id": unit["id"],
            "number": unit["number"],
            "title": unit["title"],
            "description": unit["description"],
            "lessons": lessons_list,
        })
    return jsonify({"units": units_list})


@app.route("/api/lessons/<int:lesson_id>", methods=["GET"])
def get_lesson_detail(lesson_id):
    lesson, unit = find_lesson(lesson_id)
    if lesson is None:
        return jsonify({"error": "Lesson not found"}), 404

    result = dict(lesson)
    result["unitTitle"] = unit["title"]
    result["questions"] = [hide_answer(q) for q in lesson["questions"]]
    return jsonify(result)


@app.route("/api/quiz", methods=["GET"])
def get_quiz_questions():
    pool = []
    for unit in UNITS:
        for lesson in unit["lessons"]:
            for q in lesson["questions"]:
                if q["type"] != "arrange_blocks":
                    item = hide_answer(q)
                    item["unitTitle"] = unit["title"]
                    pool.append(item)

    return jsonify({"questions": random.sample(pool, min(8, len(pool)))})


@app.route("/api/submit-answer", methods=["POST"])
def submit_answer():
    data = request.get_json() or {}
    question = find_question(data.get("questionId"))
    if question is None:
        return jsonify({"error": "Question not found"}), 404

    student_answer = data.get("answer")
    expected_answer = question["answer"]

    if question["type"] == "arrange_blocks":
        is_correct = student_answer == expected_answer
    else:
        is_correct = str(student_answer).strip() == str(expected_answer).strip()

    return jsonify({
        "correct": is_correct,
        "correctAnswer": expected_answer,
        "explanation": question["explanation"],
        "xpReward": 10 if is_correct else 0,
    })


@app.route("/api/achievements", methods=["GET"])
def get_achievements():
    return jsonify({"achievements": ACHIEVEMENTS})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
