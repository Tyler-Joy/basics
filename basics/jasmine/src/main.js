
var basics = {
    // (Number, Number) -> Number
    // Returns the sum of a and b.
    add: function(a, b) {
        return a + b;
    },

    // (Number) -> Number
    // Returns x multiplied by 2.
    double: function(x) {
        return x * 2;
    },

    // (Number, Number, Number) -> Number
    // Returns the product of x, y, and z.
    multThree: function(x, y, z) {
        return x * y * z;
    },

    // (Int, Int, Int) -> Int
    // Returns total earnings from A, B, and C class seats.
    earnings: function(a, b, c) {
        return (a * 15) + (b * 12) + (c * 9);
    },

    // (Bool, Bool) -> Bool
    // Returns true if both x and y are true.
    both: function(x, y) {
        return x && y;
    },

    // (Number, Bool) -> String
    // Returns walk or drive.
    walkOrDrive: function(miles, isNiceWeather) {
        if (miles <= 0.25 && isNiceWeather) {
            return "walk";
        }
        return "drive";
    },

    // (Int, Number) -> String
    // Returns the population density classification.
    howPopulated: function(population, landArea) {
        if (population / landArea > 100) {
            return "Densely Populated";
        }
        return "Sparsely Populated";
    },

    // (Int) -> String
    // Returns the appropriate number of stars.
    goldStars: function(points) {
        if (points < 1000) {
            return "*";
        } else if (points < 5000) {
            return "**";
        } else if (points < 8000) {
            return "***";
        } else if (points < 10000) {
            return "****";
        }
        return "*****";
    },

    // (String) -> Int
    // Returns points for an American football scoring action.
    howManyPoints: function(scoringAction) {
        if (scoringAction === "extra kick") {
            return 1;
        } else if (scoringAction === "extra conv") {
            return 2;
        } else if (scoringAction === "safety") {
            return 2;
        } else if (scoringAction === "fg") {
            return 3;
        } else if (scoringAction === "td") {
            return 6;
        }
    }
};

