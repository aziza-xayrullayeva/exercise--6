function teskariMatn(matn) {
    // Matnni harflarga bo'lamiz, teskari qilamiz va yana birlashtiramiz
    return matn.split("").reverse().join("");
}

let sozlama = "JavaScript";
console.log(teskariMatn(sozlama)); // Natija: tpircSavaJ
