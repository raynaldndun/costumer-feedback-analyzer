import stanza

# Inisialisasi pipeline bahasa Indonesia (tokenizer + POS)
nlp = stanza.Pipeline('id', processors='tokenize,pos', use_gpu=False)

def analyze_sentiment(text: str) -> dict:
  
    doc = nlp(text)
    tokens = []
    pos_tags = []

    for sentence in doc.sentences:
        for word in sentence.words:
            tokens.append(word.text.lower())
            pos_tags.append((word.text, word.xpos))

    # Keyword-based sentiment
    positive_keywords = ["bagus", "puas", "baik", "senang", "memuaskan", "cepat", "mantap"]
    negative_keywords = ["kecewa", "buruk", "lama", "masalah", "tidak", "jelek", "rusak", "lambat"]

    pos_count = sum(tok in positive_keywords for tok in tokens)
    neg_count = sum(tok in negative_keywords for tok in tokens)

    if pos_count > neg_count:
        label = "positif"
        score = 0.5 + (0.5 * (pos_count / (pos_count + neg_count + 1)))
    elif neg_count > pos_count:
        label = "negatif"
        score = 0.5 - (0.5 * (neg_count / (pos_count + neg_count + 1)))
    else:
        label = "netral"
        score = 0.5

    return {
        "label": label,
        "score": round(score, 2),
        "tokens": tokens,
        "pos_tags": pos_tags
    }

# Tes cepat
if __name__ == "__main__":
    hasil = analyze_sentiment("Saya sangat puas dengan pelayanan cepat dan ramah.")
    print(hasil)
