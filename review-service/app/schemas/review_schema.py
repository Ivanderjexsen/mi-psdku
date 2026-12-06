
from app.exceptions import ValidationError

MAX_COMMENT_LENGTH = 1000


def _is_int(value):
    return isinstance(value, int) and not isinstance(value, bool)


def _rating_error(value):
    if not _is_int(value) or not 1 <= value <= 5:
        return "Field rating harus berupa angka bulat antara 1 sampai 5"
    return None


def _comment_error(value):
    if not isinstance(value, str):
        return "Field comment harus berupa teks"
    if len(value) > MAX_COMMENT_LENGTH:
        return f"Field comment maksimal {MAX_COMMENT_LENGTH} karakter"
    return None


# Identitas user tidak diambil dari body.
# user_id dan name akan diberikan controller dari header Gateway.
def validate_create_review(payload):
    if not isinstance(payload, dict):
        raise ValidationError({
            "body": ["Body request harus berupa JSON object"]
        })

    errors = {}

    product_id = payload.get("product_id")

    if product_id is None:
        errors["product_id"] = ["Field product_id wajib diisi"]
    elif not _is_int(product_id) or product_id < 1:
        errors["product_id"] = [
            "Field product_id harus berupa angka bulat minimal 1"
        ]

    if payload.get("rating") is None:
        errors["rating"] = ["Field rating wajib diisi"]
    elif _rating_error(payload["rating"]):
        errors["rating"] = [_rating_error(payload["rating"])]

    comment = payload.get("comment", "")

    if _comment_error(comment):
        errors["comment"] = [_comment_error(comment)]

    if errors:
        raise ValidationError(errors)

    return {
        "product_id": product_id,
        "rating": payload["rating"],
        "comment": comment,
    }


def validate_update_review(payload):
    if not isinstance(payload, dict):
        raise ValidationError({
            "body": ["Body request harus berupa JSON object"]
        })

    errors = {}
    data = {}

    if "rating" not in payload and "comment" not in payload:
        errors["body"] = [
            "Kirim minimal salah satu dari rating atau comment"
        ]

    if "rating" in payload:
        if _rating_error(payload["rating"]):
            errors["rating"] = [_rating_error(payload["rating"])]
        else:
            data["rating"] = payload["rating"]

    if "comment" in payload:
        if _comment_error(payload["comment"]):
            errors["comment"] = [_comment_error(payload["comment"])]
        else:
            data["comment"] = payload["comment"]

    if errors:
        raise ValidationError(errors)

    return data
