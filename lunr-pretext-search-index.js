var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "frontmatter-colophon",
  "level": "1",
  "url": "frontmatter-colophon.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": "  "
},
{
  "id": "sec-sets",
  "level": "1",
  "url": "sec-sets.html",
  "type": "Section",
  "number": "1.1",
  "title": "Sets",
  "body": " Sets   In the sciences, knowledge is often derived from experimentation in a process known as inductive reasoning . While these methods may provide insight into a problem, inductive reasoning is not a valid method of producing mathematical truth. Instead, mathematicians produce new knowledge from known truths using logical inference in a process known as deductive reasoning . In fact, all mathematical knowledge is derived from only nine statements that are assumed to be true called axioms . These axioms and the truths derived from them are known as Zermelo-Fraenkel Set Theory .  For this reason, sets and set operations are unavoidable in any careful treatment of mathematics. While our treatment of algebra is careful, this is not meant to be a course on the foundations of mathematics. We present here the rudiments of a set theory that includes only the pieces absolutely necessary for the development of the material relevant to basic algebra. We begin with the intuitive definition of a set.    Representations of Sets       Membership operator    A set   Set  is a collection of objects called elements   Set  Element  or members   Set  Member  of the set. We specify that an object is an element of the set by writing and say is an element (or member) of     Sets are effectively mathematical containers for things . While there is no restriction on what kinds of things we can place in a set, we will focus on sets that contain numbers. For small collections of things , we can write down the elements explicitly.   Roster Notation    Roster notation   Set  Roster Notation  specifies the elements of a set as a comma separated list surrounded by curly braces.    Most interesting sets either have more elements than we want to write down or more elements than we can write down. For large sets, we use a sort of description of the elements.   Set-Builder Notation    Set-builder notation   Set  Set-Builder Notation  specifies the members of a set using a variable and condition for membership in the set.    The condition for membership must always be a statement that is either true or false. It allows us to test whether a thing belongs in the set.   Roster Notation   Express the set with elements , , , and in .          Set-Builder Notation   Express the set that contains all positive, even integers in .    By definition, the even positive integers are all the multiples of : The ellipsis ( ) here means the list continues according to the pattern. Therefore we can express the set of even positive integers as   Note that we can use the conditions in the set-builder notation of to test whether any thing is an element of . For example, we can conclude a Zebra is not an element of this set because a Zebra is not a number (let alone twice an integer).  More practically, we can test whether by first writing Since is not an integer, we conclude .  Similarly, we can test whether by writing Since is a positive integer, we conclude .      Subsets and Equality  In order to work with sets effectively, we need a way to compare sets analogous to how we compare numbers. The simplest comparison we can make is sameness . For numbers, this is important because the same number can have two different representations, such as The idea for sets is the same a set might have more than one representation.    Let and be sets. We say the sets and are equal   Set  Equal  and write      Equality of sets  if and have the exact same elements.     The sets and are equal.    The sets and are not equal.   Sets have a particularly odd quirk: they do not keep track of repetition.   The sets and are equal.   The other comparison we can make is an order relationship. For any two numbers, we indicate which one is the smaller of the two using the symbol , such as For sets, we have a similar sort of ordering.   Subset   Let and be sets. We say that is a subset   Set  Subset  of and write      Subset operator  if every element of is also an element of .     Every set is a subset of itself, .    The set is a subset of the set . The set is not a subset of the set .   A very nice property of numbers is that any two numbers, and , must satisfy Unfortunately, this is not the case for sets. It may be the case that two sets and satisfy and . We call such sets incomparable   Set  Incomparable     The set is not a subset of and the set is not a subset of the set .   Finally, we note that in some instances we may wish to exclude the possibility that two objects are the same in an order relationship. With numbers, we use the symbol to indicate that one number is strictly smaller than the other, such as There is a strongly analogous notational change if we want to emphasize that one set is a subset of another, but the two sets are not the same.   Proper Subset   Let and be sets. We say that is a proper subset   Set  Subset  Proper  of and write      Proper subset operator  if every element of is also an element of and .     The set is a proper subset of the set . We could write either or . We use the latter when it is important to emphasize that the two sets are not the same.     Special Sets  Certain sets appear so frequently that mathematicians use an agreed upon symbol to refer to the set. We collect a list of these sets below.   The Empty Set   The empty set   Set  Empty  is the set with no elements, .     The empty set       For convenience, the is a subset of every set.    The Natural Numbers   The set of natural numbers   Set  Natural Numbers  is the set with elements all positive integers,      The set of natural numbers       The Integers   The set of integers   Set  Integers  is the set with elements all integers,      The set of integers       The Rational Numbers   The set of rational numbers   Set  Rational Numbers  is the set with elements all rational numbers,      The set of rational numbers       The Real Numbers   The set of real numbers   Set  Real Numbers  is the set with elements all real numbers, .     The set of real numbers.      These sets of real numbers are related in the following way Each of the containments is proper because, for example,   Every natural number is an integer, but and .    Every integer is a rational number, but and .    Every rational number is a real number, but and .       Intervals  A particularly special class of subsets of are the intervals . These sets arise frequently, so it is important to specify the notation and a graphical representation for each one.   Open Interval   Let and be real numbers and assume that . An open interval   Set  Interval  Open  is a set that takes one of the following forms.      The open intervals      A number line with the open interval from a to b shaded.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with an open circle, so it is not included, and the point is marked with an open circle, so it is not included.         a   b          A number line shaded to the right of a, with an open circle at a.   The picture is a number line with arrowheads at both ends, with the point marked on it. The portion of the line to the right of is shaded and the shading ends in an arrowhead, which shows that it continues without bound. The point is marked with an open circle, so it is not included.         a          A number line shaded to the left of b, with an open circle at b.   The picture is a number line with arrowheads at both ends, with the point marked on it. The portion of the line to the left of is shaded and the shading ends in an arrowhead, which shows that it continues without bound. The point is marked with an open circle, so it is not included.         b          Closed Interval   Let and be real numbers and assume that . A closed interval   Set  Interval  Closed  is a set that takes one of the following forms      The closed intervals      A number line with the closed interval from a to b shaded.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with a closed circle, so it is included, and the point is marked with a closed circle, so it is included.         a   b          A number line shaded to the right of a, with a closed circle at a.   The picture is a number line with arrowheads at both ends, with the point marked on it. The portion of the line to the right of is shaded and the shading ends in an arrowhead, which shows that it continues without bound. The point is marked with a closed circle, so it is included.         a          A number line shaded to the left of b, with a closed circle at b.   The picture is a number line with arrowheads at both ends, with the point marked on it. The portion of the line to the left of is shaded and the shading ends in an arrowhead, which shows that it continues without bound. The point is marked with a closed circle, so it is included.         b          Half-Open Interval   Let and be real numbers and assume that . A half-open interval   Set  Interval  Half-Open  from to takes one of the following forms.      The half-open intervals      A number line with the interval from a to b shaded, open at a and closed at b.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with an open circle, so it is not included, and the point is marked with a closed circle, so it is included.         a   b          A number line with the interval from a to b shaded, closed at a and open at b.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with a closed circle, so it is included, and the point is marked with an open circle, so it is not included.         a   b           Basic Set Operations  There are two common operations that we will frequently need to perform on sets.   Intersection   Let and be sets. The intersection   Set  Intersection  of and is the set      The intersection is the largest set that is a subset of and a subset of .    Union   Let and be sets. The union   Set  Union  of and is the set      In mathematics, the word or is inclusive . This means the condition or allows for the possibility that  and  .    The union is the smallest set that contains both and as subsets.    Intersection of Intervals   Find the intersection of the intervals and . Sketch the intersection on a number line.    The intersection of the intervals and is the set    The intervals , , and their intersection      A number line with the interval from 0 to 2 shaded, closed at 0 and open at 2.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with a closed circle, so it is included, and the point is marked with an open circle, so it is not included.         0   2          A number line with the interval from 1 to 3 shaded, open at 1 and closed at 3.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with an open circle, so it is not included, and the point is marked with a closed circle, so it is included.         1   3          A number line with the open interval from 1 to 2 shaded.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with an open circle, so it is not included, and the point is marked with an open circle, so it is not included.         1   2            Union of Intervals   Find the union of the two intervals and . Sketch the union on a number line.    The union of the two intervals and is the set    The intervals , , and their union      A number line with the interval from -1 to 2 shaded, closed at -1 and open at 2.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with a closed circle, so it is included, and the point is marked with an open circle, so it is not included.         -1   2          A number line with the interval from 1 to 4 shaded, open at 1 and closed at 4.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with an open circle, so it is not included, and the point is marked with a closed circle, so it is included.         1   4          A number line with the closed interval from -1 to 4 shaded.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with a closed circle, so it is included, and the point is marked with a closed circle, so it is included.         -1   4                Write the real numbers that are at least as large as 2 and less than 5 in set notation.       Write in set notation. Graph the result on a number line.       Write in set notation. Graph the result on a number line.       Write in set notation. Graph the result on a number line.       Write in set notation. Graph the result on a number line.     "
},
{
  "id": "sets-intro-1",
  "level": "2",
  "url": "sec-sets.html#sets-intro-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "axioms "
},
{
  "id": "def-set",
  "level": "2",
  "url": "sec-sets.html#def-set",
  "type": "Definition",
  "number": "1.1.1",
  "title": "",
  "body": "     Membership operator    A set   Set  is a collection of objects called elements   Set  Element  or members   Set  Member  of the set. We specify that an object is an element of the set by writing and say is an element (or member) of    "
},
{
  "id": "def-roster_notation",
  "level": "2",
  "url": "sec-sets.html#def-roster_notation",
  "type": "Definition",
  "number": "1.1.2",
  "title": "Roster Notation.",
  "body": " Roster Notation    Roster notation   Set  Roster Notation  specifies the elements of a set as a comma separated list surrounded by curly braces.   "
},
{
  "id": "def-set_builder_notation",
  "level": "2",
  "url": "sec-sets.html#def-set_builder_notation",
  "type": "Definition",
  "number": "1.1.3",
  "title": "Set-Builder Notation.",
  "body": " Set-Builder Notation    Set-builder notation   Set  Set-Builder Notation  specifies the members of a set using a variable and condition for membership in the set.   "
},
{
  "id": "eg-roster_notation",
  "level": "2",
  "url": "sec-sets.html#eg-roster_notation",
  "type": "Example",
  "number": "1.1.4",
  "title": "Roster Notation.",
  "body": " Roster Notation   Express the set with elements , , , and in .        "
},
{
  "id": "eg-set_builder_notation",
  "level": "2",
  "url": "sec-sets.html#eg-set_builder_notation",
  "type": "Example",
  "number": "1.1.5",
  "title": "Set-Builder Notation.",
  "body": " Set-Builder Notation   Express the set that contains all positive, even integers in .    By definition, the even positive integers are all the multiples of : The ellipsis ( ) here means the list continues according to the pattern. Therefore we can express the set of even positive integers as   Note that we can use the conditions in the set-builder notation of to test whether any thing is an element of . For example, we can conclude a Zebra is not an element of this set because a Zebra is not a number (let alone twice an integer).  More practically, we can test whether by first writing Since is not an integer, we conclude .  Similarly, we can test whether by writing Since is a positive integer, we conclude .   "
},
{
  "id": "def-set_equality",
  "level": "2",
  "url": "sec-sets.html#def-set_equality",
  "type": "Definition",
  "number": "1.1.6",
  "title": "",
  "body": "  Let and be sets. We say the sets and are equal   Set  Equal  and write      Equality of sets  if and have the exact same elements.   "
},
{
  "id": "eg-equality_of_sets",
  "level": "2",
  "url": "sec-sets.html#eg-equality_of_sets",
  "type": "Example",
  "number": "1.1.7",
  "title": "",
  "body": " The sets and are equal.  "
},
{
  "id": "eg-unequal_sets",
  "level": "2",
  "url": "sec-sets.html#eg-unequal_sets",
  "type": "Example",
  "number": "1.1.8",
  "title": "",
  "body": " The sets and are not equal.  "
},
{
  "id": "eg-sets_do_not_count_repitition",
  "level": "2",
  "url": "sec-sets.html#eg-sets_do_not_count_repitition",
  "type": "Example",
  "number": "1.1.9",
  "title": "",
  "body": " The sets and are equal.  "
},
{
  "id": "def-subset",
  "level": "2",
  "url": "sec-sets.html#def-subset",
  "type": "Definition",
  "number": "1.1.10",
  "title": "Subset.",
  "body": " Subset   Let and be sets. We say that is a subset   Set  Subset  of and write      Subset operator  if every element of is also an element of .   "
},
{
  "id": "rmk-set_subset_self",
  "level": "2",
  "url": "sec-sets.html#rmk-set_subset_self",
  "type": "Remark",
  "number": "1.1.11",
  "title": "",
  "body": " Every set is a subset of itself, .  "
},
{
  "id": "eg-subset",
  "level": "2",
  "url": "sec-sets.html#eg-subset",
  "type": "Example",
  "number": "1.1.12",
  "title": "",
  "body": " The set is a subset of the set . The set is not a subset of the set .  "
},
{
  "id": "subsec-subsets_and_equality-12",
  "level": "2",
  "url": "sec-sets.html#subsec-subsets_and_equality-12",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "incomparable "
},
{
  "id": "eg-incomparable_sets",
  "level": "2",
  "url": "sec-sets.html#eg-incomparable_sets",
  "type": "Example",
  "number": "1.1.13",
  "title": "",
  "body": " The set is not a subset of and the set is not a subset of the set .  "
},
{
  "id": "def-proper_subset",
  "level": "2",
  "url": "sec-sets.html#def-proper_subset",
  "type": "Definition",
  "number": "1.1.14",
  "title": "Proper Subset.",
  "body": " Proper Subset   Let and be sets. We say that is a proper subset   Set  Subset  Proper  of and write      Proper subset operator  if every element of is also an element of and .   "
},
{
  "id": "eg-proper_subset",
  "level": "2",
  "url": "sec-sets.html#eg-proper_subset",
  "type": "Example",
  "number": "1.1.15",
  "title": "",
  "body": " The set is a proper subset of the set . We could write either or . We use the latter when it is important to emphasize that the two sets are not the same.  "
},
{
  "id": "def-empty_set",
  "level": "2",
  "url": "sec-sets.html#def-empty_set",
  "type": "Definition",
  "number": "1.1.16",
  "title": "The Empty Set.",
  "body": " The Empty Set   The empty set   Set  Empty  is the set with no elements, .     The empty set     "
},
{
  "id": "rmk-empty_set_subset_all_sets",
  "level": "2",
  "url": "sec-sets.html#rmk-empty_set_subset_all_sets",
  "type": "Remark",
  "number": "1.1.17",
  "title": "",
  "body": " For convenience, the is a subset of every set.  "
},
{
  "id": "def-naturals",
  "level": "2",
  "url": "sec-sets.html#def-naturals",
  "type": "Definition",
  "number": "1.1.18",
  "title": "The Natural Numbers.",
  "body": " The Natural Numbers   The set of natural numbers   Set  Natural Numbers  is the set with elements all positive integers,      The set of natural numbers     "
},
{
  "id": "def-integers",
  "level": "2",
  "url": "sec-sets.html#def-integers",
  "type": "Definition",
  "number": "1.1.19",
  "title": "The Integers.",
  "body": " The Integers   The set of integers   Set  Integers  is the set with elements all integers,      The set of integers     "
},
{
  "id": "def-rationals",
  "level": "2",
  "url": "sec-sets.html#def-rationals",
  "type": "Definition",
  "number": "1.1.20",
  "title": "The Rational Numbers.",
  "body": " The Rational Numbers   The set of rational numbers   Set  Rational Numbers  is the set with elements all rational numbers,      The set of rational numbers     "
},
{
  "id": "def-reals",
  "level": "2",
  "url": "sec-sets.html#def-reals",
  "type": "Definition",
  "number": "1.1.21",
  "title": "The Real Numbers.",
  "body": " The Real Numbers   The set of real numbers   Set  Real Numbers  is the set with elements all real numbers, .     The set of real numbers.     "
},
{
  "id": "def-open_interval",
  "level": "2",
  "url": "sec-sets.html#def-open_interval",
  "type": "Definition",
  "number": "1.1.22",
  "title": "Open Interval.",
  "body": " Open Interval   Let and be real numbers and assume that . An open interval   Set  Interval  Open  is a set that takes one of the following forms.    "
},
{
  "id": "fig-open_intervals",
  "level": "2",
  "url": "sec-sets.html#fig-open_intervals",
  "type": "Figure",
  "number": "1.1.23",
  "title": "",
  "body": " The open intervals      A number line with the open interval from a to b shaded.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with an open circle, so it is not included, and the point is marked with an open circle, so it is not included.         a   b          A number line shaded to the right of a, with an open circle at a.   The picture is a number line with arrowheads at both ends, with the point marked on it. The portion of the line to the right of is shaded and the shading ends in an arrowhead, which shows that it continues without bound. The point is marked with an open circle, so it is not included.         a          A number line shaded to the left of b, with an open circle at b.   The picture is a number line with arrowheads at both ends, with the point marked on it. The portion of the line to the left of is shaded and the shading ends in an arrowhead, which shows that it continues without bound. The point is marked with an open circle, so it is not included.         b        "
},
{
  "id": "def-closed_interval",
  "level": "2",
  "url": "sec-sets.html#def-closed_interval",
  "type": "Definition",
  "number": "1.1.24",
  "title": "Closed Interval.",
  "body": " Closed Interval   Let and be real numbers and assume that . A closed interval   Set  Interval  Closed  is a set that takes one of the following forms    "
},
{
  "id": "fig-closed_intervals",
  "level": "2",
  "url": "sec-sets.html#fig-closed_intervals",
  "type": "Figure",
  "number": "1.1.25",
  "title": "",
  "body": " The closed intervals      A number line with the closed interval from a to b shaded.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with a closed circle, so it is included, and the point is marked with a closed circle, so it is included.         a   b          A number line shaded to the right of a, with a closed circle at a.   The picture is a number line with arrowheads at both ends, with the point marked on it. The portion of the line to the right of is shaded and the shading ends in an arrowhead, which shows that it continues without bound. The point is marked with a closed circle, so it is included.         a          A number line shaded to the left of b, with a closed circle at b.   The picture is a number line with arrowheads at both ends, with the point marked on it. The portion of the line to the left of is shaded and the shading ends in an arrowhead, which shows that it continues without bound. The point is marked with a closed circle, so it is included.         b        "
},
{
  "id": "def-half_open_interval",
  "level": "2",
  "url": "sec-sets.html#def-half_open_interval",
  "type": "Definition",
  "number": "1.1.26",
  "title": "Half-Open Interval.",
  "body": " Half-Open Interval   Let and be real numbers and assume that . A half-open interval   Set  Interval  Half-Open  from to takes one of the following forms.    "
},
{
  "id": "fig-half_open_intervals",
  "level": "2",
  "url": "sec-sets.html#fig-half_open_intervals",
  "type": "Figure",
  "number": "1.1.27",
  "title": "",
  "body": " The half-open intervals      A number line with the interval from a to b shaded, open at a and closed at b.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with an open circle, so it is not included, and the point is marked with a closed circle, so it is included.         a   b          A number line with the interval from a to b shaded, closed at a and open at b.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with a closed circle, so it is included, and the point is marked with an open circle, so it is not included.         a   b        "
},
{
  "id": "def-intersection",
  "level": "2",
  "url": "sec-sets.html#def-intersection",
  "type": "Definition",
  "number": "1.1.28",
  "title": "Intersection.",
  "body": " Intersection   Let and be sets. The intersection   Set  Intersection  of and is the set    "
},
{
  "id": "rmk-intersection_maximal",
  "level": "2",
  "url": "sec-sets.html#rmk-intersection_maximal",
  "type": "Remark",
  "number": "1.1.29",
  "title": "",
  "body": " The intersection is the largest set that is a subset of and a subset of .  "
},
{
  "id": "def-union",
  "level": "2",
  "url": "sec-sets.html#def-union",
  "type": "Definition",
  "number": "1.1.30",
  "title": "Union.",
  "body": " Union   Let and be sets. The union   Set  Union  of and is the set    "
},
{
  "id": "rmk-inclusive_or",
  "level": "2",
  "url": "sec-sets.html#rmk-inclusive_or",
  "type": "Remark",
  "number": "1.1.31",
  "title": "",
  "body": " In mathematics, the word or is inclusive . This means the condition or allows for the possibility that  and  .  "
},
{
  "id": "rmk-union_minimal",
  "level": "2",
  "url": "sec-sets.html#rmk-union_minimal",
  "type": "Remark",
  "number": "1.1.32",
  "title": "",
  "body": " The union is the smallest set that contains both and as subsets.  "
},
{
  "id": "eg-intersection_of_intervals",
  "level": "2",
  "url": "sec-sets.html#eg-intersection_of_intervals",
  "type": "Example",
  "number": "1.1.33",
  "title": "Intersection of Intervals.",
  "body": " Intersection of Intervals   Find the intersection of the intervals and . Sketch the intersection on a number line.    The intersection of the intervals and is the set    The intervals , , and their intersection      A number line with the interval from 0 to 2 shaded, closed at 0 and open at 2.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with a closed circle, so it is included, and the point is marked with an open circle, so it is not included.         0   2          A number line with the interval from 1 to 3 shaded, open at 1 and closed at 3.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with an open circle, so it is not included, and the point is marked with a closed circle, so it is included.         1   3          A number line with the open interval from 1 to 2 shaded.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with an open circle, so it is not included, and the point is marked with an open circle, so it is not included.         1   2          "
},
{
  "id": "eg-union_of_intervals",
  "level": "2",
  "url": "sec-sets.html#eg-union_of_intervals",
  "type": "Example",
  "number": "1.1.35",
  "title": "Union of Intervals.",
  "body": " Union of Intervals   Find the union of the two intervals and . Sketch the union on a number line.    The union of the two intervals and is the set    The intervals , , and their union      A number line with the interval from -1 to 2 shaded, closed at -1 and open at 2.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with a closed circle, so it is included, and the point is marked with an open circle, so it is not included.         -1   2          A number line with the interval from 1 to 4 shaded, open at 1 and closed at 4.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with an open circle, so it is not included, and the point is marked with a closed circle, so it is included.         1   4          A number line with the closed interval from -1 to 4 shaded.   The picture is a number line with arrowheads at both ends, with the points and marked on it and the segment between them shaded. The point is marked with a closed circle, so it is included, and the point is marked with a closed circle, so it is included.         -1   4          "
},
{
  "id": "exercise-sets-interval-notation",
  "level": "2",
  "url": "sec-sets.html#exercise-sets-interval-notation",
  "type": "Exercise",
  "number": "1.1.6.1",
  "title": "",
  "body": "   Write the real numbers that are at least as large as 2 and less than 5 in set notation.   "
},
{
  "id": "exercise-sets-intersection_rays",
  "level": "2",
  "url": "sec-sets.html#exercise-sets-intersection_rays",
  "type": "Exercise",
  "number": "1.1.6.2",
  "title": "",
  "body": "   Write in set notation. Graph the result on a number line.   "
},
{
  "id": "exercise-sets-intersection_finite_intervals",
  "level": "2",
  "url": "sec-sets.html#exercise-sets-intersection_finite_intervals",
  "type": "Exercise",
  "number": "1.1.6.3",
  "title": "",
  "body": "   Write in set notation. Graph the result on a number line.   "
},
{
  "id": "exercise-sets-union_finite_intervals",
  "level": "2",
  "url": "sec-sets.html#exercise-sets-union_finite_intervals",
  "type": "Exercise",
  "number": "1.1.6.4",
  "title": "",
  "body": "   Write in set notation. Graph the result on a number line.   "
},
{
  "id": "exercise-sets-union_rays",
  "level": "2",
  "url": "sec-sets.html#exercise-sets-union_rays",
  "type": "Exercise",
  "number": "1.1.6.5",
  "title": "",
  "body": "   Write in set notation. Graph the result on a number line.   "
},
{
  "id": "sec-cartesian_coordinates",
  "level": "1",
  "url": "sec-cartesian_coordinates.html",
  "type": "Section",
  "number": "1.2",
  "title": "Cartesian Coordinates",
  "body": " Cartesian Coordinates   In mathematics, we are interested in studying how quantities change together. We will restrict our attention to two quantities at a time and will often find it useful to visualize these relationships. The Cartesian plane is the natural setting for these visualizations.      The Cartesian Plane    The Cartesian plane   Cartesian Plane  is a grid system used to describe locations using two perpendicular directions. The horizontal direction is usually called the -axis   Cartesian Plane  -axis  and the vertical direction is usually called the -axis .  Cartesian Plane  -axis  The plane is partitioned into four pieces called quadrants , depicted in      The Cartesian Plane   The Cartesian plane with the four quadrants labelled.   The picture is a coordinate grid with the horizontal -axis and the vertical -axis, each numbered from to . The axes meet at the origin and divide the plane into four regions. Quadrant I is the upper right, where both coordinates are positive, Quadrant II is the upper left, Quadrant III is the lower left, and Quadrant IV is the lower right.        Quadrant I  Quadrant II  Quadrant III  Quadrant IV       The type of things we are interested in locating will vary by application. In general, we will refer to these simply as points .  Cartesian Plane  Point  A point is located in the plane by its position relative to the -axis, called the -coordinate ,  Cartesian Plane  Point  -Coordinate  and relative to the -axis, called the -coordinate .  Cartesian Plane  Point  -Coordinate  By convention, we locate a point by first giving the -coordinate, then the -coordinate.    An ordered pair , , is the data of two real numbers. The collection of all ordered pairs of real numbers is     We encode the position of a point using its -coordinate and -coordinate using an ordered pair with the -coordinate first and the -coordinate second.   The - and -Coordinates of several points in the plane.   A coordinate grid with four points, each joined to the axes by dashed segments.   The picture is a coordinate grid with both axes numbered from to , on which four points are marked and labelled with their coordinates. The points are , , , and . For each point, a dashed vertical segment joins the point to the -axis, which shows its -coordinate, and a dashed horizontal segment joins the point to the -axis, which shows its -coordinate.                (2,3)  (-3,1)  (-4,-3)  (4,-2)            Plot the following points in the Cartesian plane.                 For each of the points that you plotted above, indicate the quadrant that contains the point.     "
},
{
  "id": "def-cartesian_plane",
  "level": "2",
  "url": "sec-cartesian_coordinates.html#def-cartesian_plane",
  "type": "Definition",
  "number": "1.2.1",
  "title": "",
  "body": "  The Cartesian plane   Cartesian Plane  is a grid system used to describe locations using two perpendicular directions. The horizontal direction is usually called the -axis   Cartesian Plane  -axis  and the vertical direction is usually called the -axis .  Cartesian Plane  -axis  The plane is partitioned into four pieces called quadrants , depicted in    "
},
{
  "id": "fig-cartesian_plane",
  "level": "2",
  "url": "sec-cartesian_coordinates.html#fig-cartesian_plane",
  "type": "Figure",
  "number": "1.2.2",
  "title": "",
  "body": " The Cartesian Plane   The Cartesian plane with the four quadrants labelled.   The picture is a coordinate grid with the horizontal -axis and the vertical -axis, each numbered from to . The axes meet at the origin and divide the plane into four regions. Quadrant I is the upper right, where both coordinates are positive, Quadrant II is the upper left, Quadrant III is the lower left, and Quadrant IV is the lower right.        Quadrant I  Quadrant II  Quadrant III  Quadrant IV      "
},
{
  "id": "subsec-the_cartesian_plane-4",
  "level": "2",
  "url": "sec-cartesian_coordinates.html#subsec-the_cartesian_plane-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "points -coordinate -coordinate "
},
{
  "id": "def-ordered_pair",
  "level": "2",
  "url": "sec-cartesian_coordinates.html#def-ordered_pair",
  "type": "Definition",
  "number": "1.2.3",
  "title": "",
  "body": "  An ordered pair , , is the data of two real numbers. The collection of all ordered pairs of real numbers is    "
},
{
  "id": "fig-location_point",
  "level": "2",
  "url": "sec-cartesian_coordinates.html#fig-location_point",
  "type": "Figure",
  "number": "1.2.4",
  "title": "",
  "body": " The - and -Coordinates of several points in the plane.   A coordinate grid with four points, each joined to the axes by dashed segments.   The picture is a coordinate grid with both axes numbered from to , on which four points are marked and labelled with their coordinates. The points are , , , and . For each point, a dashed vertical segment joins the point to the -axis, which shows its -coordinate, and a dashed horizontal segment joins the point to the -axis, which shows its -coordinate.                (2,3)  (-3,1)  (-4,-3)  (4,-2)      "
},
{
  "id": "exercise-cartesian_coordinates-plot_points",
  "level": "2",
  "url": "sec-cartesian_coordinates.html#exercise-cartesian_coordinates-plot_points",
  "type": "Exercise",
  "number": "1.2.2.1",
  "title": "",
  "body": "   Plot the following points in the Cartesian plane.             "
},
{
  "id": "exercise-cartesian_coordinates-identify_quadrants",
  "level": "2",
  "url": "sec-cartesian_coordinates.html#exercise-cartesian_coordinates-identify_quadrants",
  "type": "Exercise",
  "number": "1.2.2.2",
  "title": "",
  "body": "   For each of the points that you plotted above, indicate the quadrant that contains the point.   "
},
{
  "id": "sec-graphing_equations",
  "level": "1",
  "url": "sec-graphing_equations.html",
  "type": "Section",
  "number": "1.3",
  "title": "Graphing Equations",
  "body": " Graphing Equations   When two quantities vary together, the relationship is modeled by an equation in two variables. By convention, mathematicians use the variables and . Often, it is convenient to visualize this relationship using a graph.    Solutions to an Equation   Solution to an Equation   A solution   Equation  Solution  to an equation in the variables and is an ordered pair that make the equation true when  the first coordinate, , is substituted into the equation for , and  the second coordinate, , is substituted into the equation for .       Consider the equation . The ordered pair is a solution to this equation because is a true statement. The ordered pair is not a solution to this equation because is a false statement.    Graph of an Equation   The graph   Equation  Graph  of an equation in the variables and consists of all the points in the plane that are solutions to the equation.    Most equations that we will encounter will have infinitely many solutions. Since we cannot find all of the solutions, we will mostly rely on studying the shape of certain graphs and some specific solutions.   -intercept   A of the form is called a -intercept .  Equation  -intercept                          -intercept   A of the form is called an -intercept .  Equation  -intercept       The graph of the equation is shown below. The -intercept occurs when and The -intercept occurs when and This tells us, as ordered pairs, the -intercept occurs at and the -intercept occurs at . In general, every point on this line has coordinates of the form , where can be any real number we choose.   The graph of the equation .   A rising line that passes through the labeled points (-1,-4), (0,-2), (1,0), (2,2), and (3,4).   The graph of is a straight line that rises from left to right on a grid from -5 to 5 in both directions. The line crosses the -axis at the labeled point and the -axis at the labeled point . The points , , and are also labeled, and each lies on the line. A further point on the line is labeled to represent a general point with -coordinate , and it is drawn near .         (-1,-4)  (0,-2)  (1,0)  (2,2)  (3,4)  (x,2x-2)          Horizontal Lines  The equation where is a constant has solutions of the form , where is allowed to be any real number. The graph of this equation is a horizontal line.    Graph the equation .    The solutions to the equation have the form , where is allowed to be any real number. The graph of this equation forms the -axis in the Cartesian plane.   The graph of    The horizontal axis of a coordinate grid drawn in blue.   The graph of is the horizontal line that lies along the -axis, drawn in blue on a grid from -5 to 5 in both directions.                  Graph the equation .    The equation simplifies to . The graph of this equation is a horizontal line units above the -axis.   The graph of .   A horizontal line in the upper half of the plane at height about 2.3.   The graph of is a horizontal line drawn on a grid that shows from -5 to 5 and from 0 to 5. The line lies between 2 and 3 on the -axis, at height . It extends across the full width of the grid.                  Vertical Lines  The equation where is a constant has solutions of the form , where is allowed to be any real number. The graph of this equation is a vertical line.    Graph the equation .    The solutions to the equation have the form , where is allowed to be any real number. The graph of this equation forms the -axis in the Cartesian plane.   The graph of   The vertical axis of a coordinate grid drawn in blue.   The graph of is the vertical line that lies along the -axis, drawn in blue on a grid from -5 to 5 in both directions.                  Graph the equation .    The equation reduces to . The graph of this equation is a vertical line units to the right of the -axis.   The graph of .   A vertical line just to the right of the vertical axis.   The graph of is a vertical line drawn on a grid from -5 to 5 in both directions. The line lies between 0 and 1 on the -axis, closer to 1 than to 0, and it extends across the full height of the grid.                   Consider the equation . The graph of this equation is given below. Use the equation and the graph to answer the following questions.   Graph of .   A rising line with small positive slope that crosses the axes at (3,0) and (0,-2).   The graph of is a straight line that rises from left to right on a grid from -5 to 5 in both directions. The line crosses the -axis at and the -axis at . It enters the grid at the bottom near and leaves at the right edge near .                  Find the value of such that the point lies on the graph of the equation. Plot this point on the graph above and label it.       Find the value of such that the point lies on the graph of the equation. Plot this point on the graph above and label it.       Is the point on the graph of the equation? Justify your answer using the equation of the graph.       Is the point on the graph of the equation? Justify your answer using the equation of the graph.     "
},
{
  "id": "def-solution",
  "level": "2",
  "url": "sec-graphing_equations.html#def-solution",
  "type": "Definition",
  "number": "1.3.1",
  "title": "Solution to an Equation.",
  "body": " Solution to an Equation   A solution   Equation  Solution  to an equation in the variables and is an ordered pair that make the equation true when  the first coordinate, , is substituted into the equation for , and  the second coordinate, , is substituted into the equation for .     "
},
{
  "id": "eg-solution_to_2x_minus_2",
  "level": "2",
  "url": "sec-graphing_equations.html#eg-solution_to_2x_minus_2",
  "type": "Example",
  "number": "1.3.2",
  "title": "",
  "body": " Consider the equation . The ordered pair is a solution to this equation because is a true statement. The ordered pair is not a solution to this equation because is a false statement.  "
},
{
  "id": "def-graph",
  "level": "2",
  "url": "sec-graphing_equations.html#def-graph",
  "type": "Definition",
  "number": "1.3.3",
  "title": "Graph of an Equation.",
  "body": " Graph of an Equation   The graph   Equation  Graph  of an equation in the variables and consists of all the points in the plane that are solutions to the equation.   "
},
{
  "id": "def-y_intercept",
  "level": "2",
  "url": "sec-graphing_equations.html#def-y_intercept",
  "type": "Definition",
  "number": "1.3.4",
  "title": "<span class=\"process-math\">\\(y\\)<\/span>-intercept.",
  "body": " -intercept   A of the form is called a -intercept .  Equation  -intercept     "
},
{
  "id": "def-x_intercept",
  "level": "2",
  "url": "sec-graphing_equations.html#def-x_intercept",
  "type": "Definition",
  "number": "1.3.5",
  "title": "<span class=\"process-math\">\\(x\\)<\/span>-intercept.",
  "body": " -intercept   A of the form is called an -intercept .  Equation  -intercept     "
},
{
  "id": "eg-graph_2x_minus_2",
  "level": "2",
  "url": "sec-graphing_equations.html#eg-graph_2x_minus_2",
  "type": "Example",
  "number": "1.3.6",
  "title": "",
  "body": " The graph of the equation is shown below. The -intercept occurs when and The -intercept occurs when and This tells us, as ordered pairs, the -intercept occurs at and the -intercept occurs at . In general, every point on this line has coordinates of the form , where can be any real number we choose.   The graph of the equation .   A rising line that passes through the labeled points (-1,-4), (0,-2), (1,0), (2,2), and (3,4).   The graph of is a straight line that rises from left to right on a grid from -5 to 5 in both directions. The line crosses the -axis at the labeled point and the -axis at the labeled point . The points , , and are also labeled, and each lies on the line. A further point on the line is labeled to represent a general point with -coordinate , and it is drawn near .         (-1,-4)  (0,-2)  (1,0)  (2,2)  (3,4)  (x,2x-2)       "
},
{
  "id": "eg-equation_x_axis",
  "level": "2",
  "url": "sec-graphing_equations.html#eg-equation_x_axis",
  "type": "Example",
  "number": "1.3.8",
  "title": "",
  "body": "  Graph the equation .    The solutions to the equation have the form , where is allowed to be any real number. The graph of this equation forms the -axis in the Cartesian plane.   The graph of    The horizontal axis of a coordinate grid drawn in blue.   The graph of is the horizontal line that lies along the -axis, drawn in blue on a grid from -5 to 5 in both directions.               "
},
{
  "id": "eg-horizontal_line",
  "level": "2",
  "url": "sec-graphing_equations.html#eg-horizontal_line",
  "type": "Example",
  "number": "1.3.10",
  "title": "",
  "body": "  Graph the equation .    The equation simplifies to . The graph of this equation is a horizontal line units above the -axis.   The graph of .   A horizontal line in the upper half of the plane at height about 2.3.   The graph of is a horizontal line drawn on a grid that shows from -5 to 5 and from 0 to 5. The line lies between 2 and 3 on the -axis, at height . It extends across the full width of the grid.               "
},
{
  "id": "eg-equation_y_axis",
  "level": "2",
  "url": "sec-graphing_equations.html#eg-equation_y_axis",
  "type": "Example",
  "number": "1.3.12",
  "title": "",
  "body": "  Graph the equation .    The solutions to the equation have the form , where is allowed to be any real number. The graph of this equation forms the -axis in the Cartesian plane.   The graph of   The vertical axis of a coordinate grid drawn in blue.   The graph of is the vertical line that lies along the -axis, drawn in blue on a grid from -5 to 5 in both directions.               "
},
{
  "id": "eg-vertical_line",
  "level": "2",
  "url": "sec-graphing_equations.html#eg-vertical_line",
  "type": "Example",
  "number": "1.3.14",
  "title": "",
  "body": "  Graph the equation .    The equation reduces to . The graph of this equation is a vertical line units to the right of the -axis.   The graph of .   A vertical line just to the right of the vertical axis.   The graph of is a vertical line drawn on a grid from -5 to 5 in both directions. The line lies between 0 and 1 on the -axis, closer to 1 than to 0, and it extends across the full height of the grid.               "
},
{
  "id": "fig-ex-graphing-setup",
  "level": "2",
  "url": "sec-graphing_equations.html#fig-ex-graphing-setup",
  "type": "Figure",
  "number": "1.3.16",
  "title": "",
  "body": " Graph of .   A rising line with small positive slope that crosses the axes at (3,0) and (0,-2).   The graph of is a straight line that rises from left to right on a grid from -5 to 5 in both directions. The line crosses the -axis at and the -axis at . It enters the grid at the bottom near and leaves at the right edge near .             "
},
{
  "id": "exercise-graphing_eqs-find_x_intercept",
  "level": "2",
  "url": "sec-graphing_equations.html#exercise-graphing_eqs-find_x_intercept",
  "type": "Exercise",
  "number": "1.3.4.1",
  "title": "",
  "body": "   Find the value of such that the point lies on the graph of the equation. Plot this point on the graph above and label it.   "
},
{
  "id": "exercise-graphing_eqs-find_y_intercept",
  "level": "2",
  "url": "sec-graphing_equations.html#exercise-graphing_eqs-find_y_intercept",
  "type": "Exercise",
  "number": "1.3.4.2",
  "title": "",
  "body": "   Find the value of such that the point lies on the graph of the equation. Plot this point on the graph above and label it.   "
},
{
  "id": "exercise-graphing_eqs-point_on_graph",
  "level": "2",
  "url": "sec-graphing_equations.html#exercise-graphing_eqs-point_on_graph",
  "type": "Exercise",
  "number": "1.3.4.3",
  "title": "",
  "body": "   Is the point on the graph of the equation? Justify your answer using the equation of the graph.   "
},
{
  "id": "exercise-graphing_eqs-point_not_on_graph",
  "level": "2",
  "url": "sec-graphing_equations.html#exercise-graphing_eqs-point_not_on_graph",
  "type": "Exercise",
  "number": "1.3.4.4",
  "title": "",
  "body": "   Is the point on the graph of the equation? Justify your answer using the equation of the graph.   "
},
{
  "id": "sec-the_distance_formula",
  "level": "1",
  "url": "sec-the_distance_formula.html",
  "type": "Section",
  "number": "1.4",
  "title": "The Distance Formula",
  "body": " The Distance Formula   Within the Cartesian plane, we will often want to determine the distance between two points. In this section, we extend the notion of distance between two points on the number line to the Cartesian plane.    Distance in One Dimension    Assume and are any two numbers. The distance   Distance  Number Line  from to on the number line is given by the formula     The number measures the length of the segment of the number line starting at and ending at .   The distance from to on the number line.   A number line with the segment from x to y highlighted and its length marked.   A horizontal number line has arrows at both ends. The points and are marked with tick marks, with to the left of , and the segment between them is highlighted in blue. A brace above the segment is labeled , the distance from to .         x   y          |x - y|       Of course, we could also ask about the length of the segment of the number line starting at and ending at . suggests that these two numbers should be the same. We can verify this algebraically using : the distance from to on the number line is We say the distance is symmetric   Distance  Number Line  Symmetric  to signify that the distance between and whether you start measuring at and end at , or if you start measuring at and end at .    Distance in Two Dimensions  Our goal for this section is to measure the distance between two points in the plane using First, we must agree on what that statement should mean. In mathematics, whenever a term might be ambiguous, we remove the ambiguity by defining the term explicitly.    The distance   Distance  Cartesian Plane  between the points and in the Cartesian plane is the length of the line segment connecting the two points.   The line segment of length connecting and   A line segment in the first quadrant joining the points (x1,y1) and (x2,y2).   The picture shows the first quadrant with a blue line segment that descends from left to right. The upper left endpoint is labeled and the lower right endpoint is labeled . The values and are marked on the -axis and the values and are marked on the -axis. A brace along the segment is labeled , the length of the segment.         x  y   x_1   x_2   y_1   y_2           \\ell  (x_1,y_1)  (x_2,y_2)         To measure the length of this line, we need a little help from geometry. If our line segment were either horizontal or vertical, then we could use to measure the parallel segment of the -axis or -axis, respectively. To take advantage of these observations, we draw one horizontal line and one vertical line to form a right triangle.   The triangle formed by adding in the point   A right triangle in the first quadrant whose hypotenuse joins (x1,y1) and (x2,y2).   The picture shows the first quadrant with a right triangle whose vertices are , , and . The vertical side, drawn in red, runs from up to and has length . The horizontal side, drawn in green, runs from to and has length . The hypotenuse, drawn in blue, joins to and has length . The red and green sides are also shown as segments of the -axis from to and of the -axis from to , with the values , , , and marked.         x  y     x_1   x_2   y_1   y_2                             \\ell  b  a  (x_1,y_1)  (x_2,y_2)  (x_1,y_2)       From , we can see the length of the horizontal side is the distance between the points and along the -axis. Similarly, the length of the vertical side is the distance between the points and along the -axis. Using , we have Since we know two of the three sides, we can use the Pythagorean Theorem to find the third side.   The Pythagorean Theorem   The right triangle in satisfies the equation    Right triangle with sides of length , , and .   A right triangle with legs a and b and hypotenuse c.   A right triangle has a horizontal leg of length and a vertical leg of length . The right angle is marked where the two legs meet at the lower right vertex. The hypotenuse, which joins the other two vertices, has length .                                   a  b  c         Square the two side lengths By the Pythagorean Theorem, the square of the distance between the points and satisfies Taking the square root of both sides yields the distance formula in the plane.   The Distance Formula   The distance from the point to the point in the Cartesian plane is given by      Just like the distance between numbers, the distance between two points in the plane is symmetric. We can verify this using :      Find the distance between the points and .    By the distance between the points and is        Distance Between Points   Plot each pair of points in the plane. Find the length of the line segment that connects them.       and .        and         and         Find the perimeter of the triangle below.   The triangle with vertices , , and   A right triangle with vertices (1,4), (4,-1), and (1,-1).   A right triangle is drawn in blue on a grid with from -2 to 5 and from -2 to 5. Its vertices are labeled , , and . The right angle is at , where a vertical side of length 5 meets a horizontal side of length 3.         x  y   (1,4)  (4,-1)  (1,-1)          "
},
{
  "id": "def-1_distance",
  "level": "2",
  "url": "sec-the_distance_formula.html#def-1_distance",
  "type": "Definition",
  "number": "1.4.1",
  "title": "",
  "body": "  Assume and are any two numbers. The distance   Distance  Number Line  from to on the number line is given by the formula    "
},
{
  "id": "fig-1_distance",
  "level": "2",
  "url": "sec-the_distance_formula.html#fig-1_distance",
  "type": "Figure",
  "number": "1.4.2",
  "title": "",
  "body": " The distance from to on the number line.   A number line with the segment from x to y highlighted and its length marked.   A horizontal number line has arrows at both ends. The points and are marked with tick marks, with to the left of , and the segment between them is highlighted in blue. A brace above the segment is labeled , the distance from to .         x   y          |x - y|      "
},
{
  "id": "subsec-distance_in_one_dimension-5",
  "level": "2",
  "url": "sec-the_distance_formula.html#subsec-distance_in_one_dimension-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "symmetric "
},
{
  "id": "def-2_distance",
  "level": "2",
  "url": "sec-the_distance_formula.html#def-2_distance",
  "type": "Definition",
  "number": "1.4.3",
  "title": "",
  "body": "  The distance   Distance  Cartesian Plane  between the points and in the Cartesian plane is the length of the line segment connecting the two points.   The line segment of length connecting and   A line segment in the first quadrant joining the points (x1,y1) and (x2,y2).   The picture shows the first quadrant with a blue line segment that descends from left to right. The upper left endpoint is labeled and the lower right endpoint is labeled . The values and are marked on the -axis and the values and are marked on the -axis. A brace along the segment is labeled , the length of the segment.         x  y   x_1   x_2   y_1   y_2           \\ell  (x_1,y_1)  (x_2,y_2)        "
},
{
  "id": "fig-2_distance",
  "level": "2",
  "url": "sec-the_distance_formula.html#fig-2_distance",
  "type": "Figure",
  "number": "1.4.5",
  "title": "",
  "body": " The triangle formed by adding in the point   A right triangle in the first quadrant whose hypotenuse joins (x1,y1) and (x2,y2).   The picture shows the first quadrant with a right triangle whose vertices are , , and . The vertical side, drawn in red, runs from up to and has length . The horizontal side, drawn in green, runs from to and has length . The hypotenuse, drawn in blue, joins to and has length . The red and green sides are also shown as segments of the -axis from to and of the -axis from to , with the values , , , and marked.         x  y     x_1   x_2   y_1   y_2                             \\ell  b  a  (x_1,y_1)  (x_2,y_2)  (x_1,y_2)      "
},
{
  "id": "thm-pythagorean",
  "level": "2",
  "url": "sec-the_distance_formula.html#thm-pythagorean",
  "type": "Theorem",
  "number": "1.4.6",
  "title": "The Pythagorean Theorem.",
  "body": " The Pythagorean Theorem   The right triangle in satisfies the equation    Right triangle with sides of length , , and .   A right triangle with legs a and b and hypotenuse c.   A right triangle has a horizontal leg of length and a vertical leg of length . The right angle is marked where the two legs meet at the lower right vertex. The hypotenuse, which joins the other two vertices, has length .                                   a  b  c        "
},
{
  "id": "formula-2_distance",
  "level": "2",
  "url": "sec-the_distance_formula.html#formula-2_distance",
  "type": "Formula",
  "number": "1.4.8",
  "title": "The Distance Formula.",
  "body": " The Distance Formula   The distance from the point to the point in the Cartesian plane is given by    "
},
{
  "id": "subsec-distance_in_two_dimensions-10",
  "level": "2",
  "url": "sec-the_distance_formula.html#subsec-distance_in_two_dimensions-10",
  "type": "Remark",
  "number": "1.4.9",
  "title": "",
  "body": " Just like the distance between numbers, the distance between two points in the plane is symmetric. We can verify this using :   "
},
{
  "id": "eg-distance_between_points",
  "level": "2",
  "url": "sec-the_distance_formula.html#eg-distance_between_points",
  "type": "Example",
  "number": "1.4.10",
  "title": "",
  "body": "  Find the distance between the points and .    By the distance between the points and is    "
},
{
  "id": "exercise-distance-group_1",
  "level": "2",
  "url": "sec-the_distance_formula.html#exercise-distance-group_1",
  "type": "Exercise",
  "number": "1.4.3.1",
  "title": "",
  "body": "    and .   "
},
{
  "id": "exercise-distance-group_2",
  "level": "2",
  "url": "sec-the_distance_formula.html#exercise-distance-group_2",
  "type": "Exercise",
  "number": "1.4.3.2",
  "title": "",
  "body": "    and    "
},
{
  "id": "exercise-distance-group_3",
  "level": "2",
  "url": "sec-the_distance_formula.html#exercise-distance-group_3",
  "type": "Exercise",
  "number": "1.4.3.3",
  "title": "",
  "body": "    and    "
},
{
  "id": "exercise-distance-triangle_perimeter",
  "level": "2",
  "url": "sec-the_distance_formula.html#exercise-distance-triangle_perimeter",
  "type": "Exercise",
  "number": "1.4.3.4",
  "title": "",
  "body": "   Find the perimeter of the triangle below.   The triangle with vertices , , and   A right triangle with vertices (1,4), (4,-1), and (1,-1).   A right triangle is drawn in blue on a grid with from -2 to 5 and from -2 to 5. Its vertices are labeled , , and . The right angle is at , where a vertical side of length 5 meets a horizontal side of length 3.         x  y   (1,4)  (4,-1)  (1,-1)        "
},
{
  "id": "sec-midpoint",
  "level": "1",
  "url": "sec-midpoint.html",
  "type": "Section",
  "number": "1.5",
  "title": "The Midpoint Formula",
  "body": " The Midpoint Formula   Within the Cartesian plane, we will often want to determine the midpoint between two points. In this section, we extend the notion of midpoint between two points on the number line to the Cartesian plane.    Midpoint in One Dimension    The midpoint   Midpoint  Number Line  between two numbers and on the number line is given by the formula as depicted in .     Midpoint between two numbers   A number line with the segment from x to y highlighted and its midpoint marked.   A horizontal number line has arrows at both ends. The points and are marked with tick marks, with to the left of , and the segment between them is highlighted in blue. A third tick mark halfway between them is labeled , the midpoint.         x   y   \\frac{x + y}{2}        The midpoint is so named because it is halfway between the numbers and . We can check this using : the distance from to the midpoint is and the distance from the midpoint to is      Midpoint in Two Dimensions  Similar to the distance formula, we can find the midpoint of a line segment between the points and in the Cartesian plane using a triangle. We use to find the midpoint of the vertical and horizontal sides of the triangle, and use those as the coordinates for the midpoint as depicted in .   The triangle formed by adding in the point .   A right triangle in the first quadrant with the midpoints of its horizontal and vertical sides and of its hypotenuse marked.   The picture shows the first quadrant with a right triangle whose vertices are , , and . The vertical side is drawn in red, the horizontal side in green, and the hypotenuse in blue. The midpoint of the horizontal side is labeled , and the midpoint of the vertical side is labeled . The midpoint of the hypotenuse is labeled . The values , , and are marked on the -axis, and the values , , and are marked on the -axis.         x  y     x_1   x_2   \\frac{x_1+x_2}{2}   y_1   y_2   \\frac{y_1 + y_2}{2}     (x_1,y_1)  (x_2,y_2)  (x_1,y_2)  \\left(\\frac{x_1 + x_2}{2}, y_2\\right)  \\left(x_1, \\frac{y_1 + y_2}{2}\\right)  \\left(\\frac{x_1 + x_2}{2},\\frac{y_1 + y_2}{2}\\right)        The Midpoint Formula   The midpoint   Midpoint  Cartesian Plane  between and in the Cartesian plane is the point      Just as with the midpoint on the real line, the midpoint is halfway between the points and . The easiest way to see this is true is to make two smaller triangles inside the bigger triangle, as depicted in .   The triangle formed by adding in the point .   A right triangle in the first quadrant with two smaller shaded triangles that meet at the midpoint of the hypotenuse.   The picture shows the first quadrant with a right triangle whose vertices are , , and . The vertical side has length , the horizontal side has length , and the hypotenuse has length , each marked with a brace. The midpoints of the vertical side, the horizontal side, and the hypotenuse are marked with dots. One small triangle, shaded teal, has the upper left vertex , the midpoint of the vertical side, and the midpoint of the hypotenuse as its vertices. A second small triangle, shaded purple, has the midpoint of the hypotenuse, the midpoint of the horizontal side, and the lower right vertex as its vertices.           x  y     x_1   x_2   \\frac{x_1+x_2}{2}   y_1   y_2   \\frac{y_1 + y_2}{2}           (x_1,y_1)  (x_2,y_2)  (x_1,y_2)                          c  b  a       The two shaded triangles have the same side lengths. The horizontal side has length and the vertical side has length Using , the third side of each triangle has length which is exactly half the distance between the points and .     Use to find the midpoint between and     The -coordinate of the midpoint is and the -coordinate of the midpoint is Therefore the midpoint is          Plot the points and in the plane. Find the midpoint of the line segment that connects these two points, then plot it.       Plot the points and in the plane. Find the midpoint of the line segment that connects these two points, then plot it.     "
},
{
  "id": "def-1_midpoint",
  "level": "2",
  "url": "sec-midpoint.html#def-1_midpoint",
  "type": "Definition",
  "number": "1.5.1",
  "title": "",
  "body": "  The midpoint   Midpoint  Number Line  between two numbers and on the number line is given by the formula as depicted in .   "
},
{
  "id": "fig-1_midpoint",
  "level": "2",
  "url": "sec-midpoint.html#fig-1_midpoint",
  "type": "Figure",
  "number": "1.5.2",
  "title": "",
  "body": " Midpoint between two numbers   A number line with the segment from x to y highlighted and its midpoint marked.   A horizontal number line has arrows at both ends. The points and are marked with tick marks, with to the left of , and the segment between them is highlighted in blue. A third tick mark halfway between them is labeled , the midpoint.         x   y   \\frac{x + y}{2}      "
},
{
  "id": "subsec-midpoint_one_dimension-4",
  "level": "2",
  "url": "sec-midpoint.html#subsec-midpoint_one_dimension-4",
  "type": "Remark",
  "number": "1.5.3",
  "title": "",
  "body": " The midpoint is so named because it is halfway between the numbers and . We can check this using : the distance from to the midpoint is and the distance from the midpoint to is   "
},
{
  "id": "fig-2_midpoint",
  "level": "2",
  "url": "sec-midpoint.html#fig-2_midpoint",
  "type": "Figure",
  "number": "1.5.4",
  "title": "",
  "body": " The triangle formed by adding in the point .   A right triangle in the first quadrant with the midpoints of its horizontal and vertical sides and of its hypotenuse marked.   The picture shows the first quadrant with a right triangle whose vertices are , , and . The vertical side is drawn in red, the horizontal side in green, and the hypotenuse in blue. The midpoint of the horizontal side is labeled , and the midpoint of the vertical side is labeled . The midpoint of the hypotenuse is labeled . The values , , and are marked on the -axis, and the values , , and are marked on the -axis.         x  y     x_1   x_2   \\frac{x_1+x_2}{2}   y_1   y_2   \\frac{y_1 + y_2}{2}     (x_1,y_1)  (x_2,y_2)  (x_1,y_2)  \\left(\\frac{x_1 + x_2}{2}, y_2\\right)  \\left(x_1, \\frac{y_1 + y_2}{2}\\right)  \\left(\\frac{x_1 + x_2}{2},\\frac{y_1 + y_2}{2}\\right)      "
},
{
  "id": "def-2_midpoint",
  "level": "2",
  "url": "sec-midpoint.html#def-2_midpoint",
  "type": "Definition",
  "number": "1.5.5",
  "title": "The Midpoint Formula.",
  "body": " The Midpoint Formula   The midpoint   Midpoint  Cartesian Plane  between and in the Cartesian plane is the point    "
},
{
  "id": "rmk-2_midpoint_is_midpoint",
  "level": "2",
  "url": "sec-midpoint.html#rmk-2_midpoint_is_midpoint",
  "type": "Remark",
  "number": "1.5.6",
  "title": "",
  "body": " Just as with the midpoint on the real line, the midpoint is halfway between the points and . The easiest way to see this is true is to make two smaller triangles inside the bigger triangle, as depicted in .   The triangle formed by adding in the point .   A right triangle in the first quadrant with two smaller shaded triangles that meet at the midpoint of the hypotenuse.   The picture shows the first quadrant with a right triangle whose vertices are , , and . The vertical side has length , the horizontal side has length , and the hypotenuse has length , each marked with a brace. The midpoints of the vertical side, the horizontal side, and the hypotenuse are marked with dots. One small triangle, shaded teal, has the upper left vertex , the midpoint of the vertical side, and the midpoint of the hypotenuse as its vertices. A second small triangle, shaded purple, has the midpoint of the hypotenuse, the midpoint of the horizontal side, and the lower right vertex as its vertices.           x  y     x_1   x_2   \\frac{x_1+x_2}{2}   y_1   y_2   \\frac{y_1 + y_2}{2}           (x_1,y_1)  (x_2,y_2)  (x_1,y_2)                          c  b  a       The two shaded triangles have the same side lengths. The horizontal side has length and the vertical side has length Using , the third side of each triangle has length which is exactly half the distance between the points and .  "
},
{
  "id": "subsec-midpoint_in_two_dimensions-6",
  "level": "2",
  "url": "sec-midpoint.html#subsec-midpoint_in_two_dimensions-6",
  "type": "Example",
  "number": "1.5.8",
  "title": "",
  "body": "  Use to find the midpoint between and     The -coordinate of the midpoint is and the -coordinate of the midpoint is Therefore the midpoint is    "
},
{
  "id": "exercise-midpoint-1",
  "level": "2",
  "url": "sec-midpoint.html#exercise-midpoint-1",
  "type": "Exercise",
  "number": "1.5.3.1",
  "title": "",
  "body": "   Plot the points and in the plane. Find the midpoint of the line segment that connects these two points, then plot it.   "
},
{
  "id": "exercise-midpoint-2",
  "level": "2",
  "url": "sec-midpoint.html#exercise-midpoint-2",
  "type": "Exercise",
  "number": "1.5.3.2",
  "title": "",
  "body": "   Plot the points and in the plane. Find the midpoint of the line segment that connects these two points, then plot it.   "
},
{
  "id": "sec-circles",
  "level": "1",
  "url": "sec-circles.html",
  "type": "Section",
  "number": "1.6",
  "title": "Circles",
  "body": " Circles  In this section, we study circles in the Cartesian plane.    The circle   Circle  with radius centered at consists of all points in the Cartesian plane units away from as depicted in .     The circle of radius centered at .   A circle with a radius drawn from its center (h,k) to a point (x,y) on the circle.   A circle is drawn with its center labeled . A segment runs from the center to a point on the circle in the upper right that is labeled . A brace along the segment is labeled , the radius of the circle.                  (x,y)  (h,k)  r       To find the equation of the circle with radius and center we use . A point is on this circle if the distance between and is exactly : To make this simpler, we square each side of the equation.   The Standard Form of a Circle   The standard form of a circle   Equation  Circle  Standard Form  with radius and center is       A diameter   Circle  Diameter  of a circle is a line that connects two points on the circle through the center. The length of a diameter of a circle of radius is , and the midpoint of the diameter is the center of the circle.     A diameter of the circle of radius centered at .   A circle with a diameter drawn through its center, each half marked with the radius r.   A circle is drawn with a diameter running from a point on the circle in the lower left to the point on the circle in the upper right. The center of the circle lies on the diameter, and the center and both endpoints are marked with dots. Each half of the diameter is marked with a brace labeled , the radius of the circle.                           r  r           Write down the equation of the circle of radius centered at .       Find the center and radius of the circle Sketch a graph of the equation.       Find the radius of the circle with center that passes through the point . Write the equation of this circle in standard form. Sketch a graph of the circle.       The endpoints of a diameter of a circle are and as in . Write the equation for this circle in standard form.   A circle with and the endpoints of a diameter.   A circle with a diameter whose endpoints are (2,2) and (4,4).   A circle is drawn with a diameter running from the lower left point to the upper right point on the circle. Both endpoints are marked with dots and labeled.        (4,4)  (2,2)          "
},
{
  "id": "def-circle",
  "level": "2",
  "url": "sec-circles.html#def-circle",
  "type": "Definition",
  "number": "1.6.1",
  "title": "",
  "body": "  The circle   Circle  with radius centered at consists of all points in the Cartesian plane units away from as depicted in .   "
},
{
  "id": "fig-circle_def",
  "level": "2",
  "url": "sec-circles.html#fig-circle_def",
  "type": "Figure",
  "number": "1.6.2",
  "title": "",
  "body": " The circle of radius centered at .   A circle with a radius drawn from its center (h,k) to a point (x,y) on the circle.   A circle is drawn with its center labeled . A segment runs from the center to a point on the circle in the upper right that is labeled . A brace along the segment is labeled , the radius of the circle.                  (x,y)  (h,k)  r      "
},
{
  "id": "sec-circles-6",
  "level": "2",
  "url": "sec-circles.html#sec-circles-6",
  "type": "Definition",
  "number": "1.6.3",
  "title": "The Standard Form of a Circle.",
  "body": " The Standard Form of a Circle   The standard form of a circle   Equation  Circle  Standard Form  with radius and center is    "
},
{
  "id": "sec-circles-7",
  "level": "2",
  "url": "sec-circles.html#sec-circles-7",
  "type": "Definition",
  "number": "1.6.4",
  "title": "",
  "body": "  A diameter   Circle  Diameter  of a circle is a line that connects two points on the circle through the center. The length of a diameter of a circle of radius is , and the midpoint of the diameter is the center of the circle.   "
},
{
  "id": "fig-diameter",
  "level": "2",
  "url": "sec-circles.html#fig-diameter",
  "type": "Figure",
  "number": "1.6.5",
  "title": "",
  "body": " A diameter of the circle of radius centered at .   A circle with a diameter drawn through its center, each half marked with the radius r.   A circle is drawn with a diameter running from a point on the circle in the lower left to the point on the circle in the upper right. The center of the circle lies on the diameter, and the center and both endpoints are marked with dots. Each half of the diameter is marked with a brace labeled , the radius of the circle.                           r  r      "
},
{
  "id": "exercise-circles-equation_from_radius_and_center",
  "level": "2",
  "url": "sec-circles.html#exercise-circles-equation_from_radius_and_center",
  "type": "Exercise",
  "number": "1.6.1",
  "title": "",
  "body": "   Write down the equation of the circle of radius centered at .   "
},
{
  "id": "exercise-circles-radius_and_center_from_equation",
  "level": "2",
  "url": "sec-circles.html#exercise-circles-radius_and_center_from_equation",
  "type": "Exercise",
  "number": "1.6.2",
  "title": "",
  "body": "   Find the center and radius of the circle Sketch a graph of the equation.   "
},
{
  "id": "exercise-circles-radius_from_two_points",
  "level": "2",
  "url": "sec-circles.html#exercise-circles-radius_from_two_points",
  "type": "Exercise",
  "number": "1.6.3",
  "title": "",
  "body": "   Find the radius of the circle with center that passes through the point . Write the equation of this circle in standard form. Sketch a graph of the circle.   "
},
{
  "id": "exercise-circles-equation_from_diameter",
  "level": "2",
  "url": "sec-circles.html#exercise-circles-equation_from_diameter",
  "type": "Exercise",
  "number": "1.6.4",
  "title": "",
  "body": "   The endpoints of a diameter of a circle are and as in . Write the equation for this circle in standard form.   A circle with and the endpoints of a diameter.   A circle with a diameter whose endpoints are (2,2) and (4,4).   A circle is drawn with a diameter running from the lower left point to the upper right point on the circle. Both endpoints are marked with dots and labeled.        (4,4)  (2,2)        "
},
{
  "id": "sec-functions",
  "level": "1",
  "url": "sec-functions.html",
  "type": "Section",
  "number": "2.1",
  "title": "Functions",
  "body": " Functions   In nearly every branch of mathematics, functions are the primary objects of study. Functions provide a robust language for describing relationships between sets, and serve as the basic building blocks for modern development of algebra, geometry, trigonometry, calculus, and beyond. We develop techniques for analyzing and visualizing functions that are foundational in subsequent mathematics courses and also applicable outside of mathematics in science, technology, and engineering to model the behavior of systems.    Algebraic Functions   Function   Assume and are sets. A function from to ,  Function  written ,     Function from to  is a rule that assigns to each element a unique element .     Value of the function at     The set is the domain   Function  Domain  of . The domain of is the set of all allowable input values to the function .    The set is the codomain   Function  Codomain  of . The codomain of is the set that contains all possible output values of .    The range   Function  Range  of is the set of all possible output values    Range of         While functions are defined for arbitrary sets, we will restrict our attention to functions of the form , where is some subset of . By convention, we will use the variable to stand for some input value from the domain of .  It is common to refer to  read \" of \" as the value of at or the image of under . We will normally use the variable to stand for some output value in the range of . This relationship is made explicit by writing or saying that is a function of . Generally, the value of is determined by a choice of a specific . We call the independent variable   Function  Independent Variable  and the dependent variable .  Function  Dependent Variable    When we start from two sets and and write down a rule that assigns to each an element , we are defining a function explicitly .  Function  Explicit  Most interesting subsets of the real numbers are simply too large to provide an explicit definition. To get around this problem, we often rely on algebraic expression involving a variable, , to define our functions. These expressions are built using the operations of addition, subtraction, multiplication, division, and roots, and are called algebraic functions .  Function  Algebraic    When we write down an equation like we are defining a function implicitly .  Function  Implicit  We have not explicitly stated the domain of the function, so this function has an implied domain ,  Function  Domain  Implied  that consists of all real numbers for which the expression makes sense.    Find the implied domain and the range of the implicit function .    Since the ratio makes sense for all numbers except , the implied domain is the set   The range of this function is the set of real numbers that can be written as for some non-zero real number . If is any non-zero real number, then we can write Therefore the range of the implicit function is the set of all non-zero real numbers       Find the domain and range of the function .    The domain of is because for any real number , is always well-defined. The codomain of this function is also because for any real number , will also be a real number. To find the range, we want to describe the set   We can show this is by showing that for every real number , we can find a number such that . We simply solve this equation for in terms of  For example, if , then this formula tells us this corresponds to the input       Find the domain and range of the function .    The domain of is because for any real number , is always well-defined. The codomain of this function is also because for any real number , is a real number. To find the range, we want to describe the set   Given a real number , we want to determine whether the equation can be solved for .  When , there is exactly one solution: .  When , there are two solutions: and .  When , there are no solutions because the square root of a negative number is not a real number.  This tells us the range of our function is the interval .      Comparing Functions  Whenever we define a new mathematical object, it is important to understand when two objects are the same . For functions with the same domain and codomain, we measure equality based on the output.   Equality of Functions   Two functions and are equal   Function  Equality  if for every , .  We write      Equality of functions  to indicate that and represent the same function.      The functions defined by and are equal.    The functions and have the same domain and codomain, so it makes sense to compare these functions. For every real number  and       The functions defined by and are not equal.    It suffices to find any element of the domain where the function values are not the same. The value of at is but the value of at is Since these are not the same, we conclude .      Graphing Functions  The ability to visualize a function often provides an immense amount of insight into how the function behaves. The graph of a function is defined in a manner similar to the graph of an equation.   Graph of a Function   Assume . The graph of a function is the set of points     When the function is implicitly defined by an equation in the variables and , the will coincide with the . While most of the functions we consider will be defined by an equation in the variables and , it is not the case that all equations in and define as a function of .   The Vertical Line Test   An equation in the variables and is defines as a function of if and only if every vertical line intersects the graph of the relation in at most one point.      Consider the function defined by the rule .     Verify that is a function algebraically.    We interpret the algebraically as follows. From the , the graph of the vertical line is the set and the graph of is the set   To say these graphs intersect is to say there is a point in the intersection of these two sets. The condition for membership on the graph of determines the value of such a point and the definition of the graph of determines the -coordinate: . This tells us the line intersects the graph of at the single point .      Verify that is a function visually.    It is simpler to see that if we draw any vertical line to the right of the -axis, then there is exactly one point of intersection with the graph of .   The graph and .   The line y = x + 2 together with a dashed vertical line that crosses it once.   The graph shows the line on a grid with both axes running from to .  The line runs from the point to the point .  A dashed vertical line is drawn at , to the left of the -axis and between and , and it extends from the bottom to the top of the grid.  This vertical line meets the graph at exactly one point, which is marked and labeled .     f(x)=x+2        (a,a+2)             The equation does not define as a function of .    Recall that for every positive number , there are always two square roots: and . This tells us the ordered pairs and both satisfy the equation For example, the ordered pairs and satisfy Since the definition a requires that each element of the domain corresponds to exactly one element of the codomain, we see this cannot be a function. That is, equation fails the .   The graph of the equation and the line .   A parabola opening to the right with a dashed vertical line that crosses it at two points.   The graph of the equation is a curve with its vertex at the origin that opens to the right.  It consists of the upper branch and the lower branch , drawn for between 0 and 4 on a grid whose -values run from to .  A dashed vertical line at crosses the curve at two marked points, on the upper branch and on the lower branch.     f(x)=sqrt(x)  g(x)=-sqrt(x)         (1,1)    (1,-1)             Implied Domain, Codomain, and Range   For each function, find the implied domain, codomain, and range.                           Function Evaluation   Evaluate the given function at the given value.      ; .       ; .       ; .      Vertical Line Test   For each graph, find the domain and range. Use the to determine whether is a function of .      A wave-shaped curve with a closed point at each end.   The graph is a smooth wave drawn on a grid with both axes running from to .  It begins at a closed point near in the second quadrant, falls to a lowest point near , passes through the origin, rises to a highest point near , and ends at a closed point near .     f(x)=sin(x)                 A circle of radius 1 centered at the origin with four marked points.   The graph is a circle of radius 1 centered at the origin, drawn on a grid with both axes running from to .  The four points where the circle meets the axes, namely , , , and , are marked with closed points.                     "
},
{
  "id": "def-function",
  "level": "2",
  "url": "sec-functions.html#def-function",
  "type": "Definition",
  "number": "2.1.1",
  "title": "Function.",
  "body": " Function   Assume and are sets. A function from to ,  Function  written ,     Function from to  is a rule that assigns to each element a unique element .     Value of the function at     The set is the domain   Function  Domain  of . The domain of is the set of all allowable input values to the function .    The set is the codomain   Function  Codomain  of . The codomain of is the set that contains all possible output values of .    The range   Function  Range  of is the set of all possible output values    Range of        "
},
{
  "id": "subsec-algebraic_functions-4",
  "level": "2",
  "url": "sec-functions.html#subsec-algebraic_functions-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "value of at image of under independent variable dependent variable "
},
{
  "id": "subsec-algebraic_functions-5",
  "level": "2",
  "url": "sec-functions.html#subsec-algebraic_functions-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "explicitly algebraic functions "
},
{
  "id": "subsec-algebraic_functions-6",
  "level": "2",
  "url": "sec-functions.html#subsec-algebraic_functions-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "implicitly implied domain "
},
{
  "id": "subsec-algebraic_functions-7",
  "level": "2",
  "url": "sec-functions.html#subsec-algebraic_functions-7",
  "type": "Example",
  "number": "2.1.2",
  "title": "",
  "body": "  Find the implied domain and the range of the implicit function .    Since the ratio makes sense for all numbers except , the implied domain is the set   The range of this function is the set of real numbers that can be written as for some non-zero real number . If is any non-zero real number, then we can write Therefore the range of the implicit function is the set of all non-zero real numbers    "
},
{
  "id": "subsec-algebraic_functions-8",
  "level": "2",
  "url": "sec-functions.html#subsec-algebraic_functions-8",
  "type": "Example",
  "number": "2.1.3",
  "title": "",
  "body": "  Find the domain and range of the function .    The domain of is because for any real number , is always well-defined. The codomain of this function is also because for any real number , will also be a real number. To find the range, we want to describe the set   We can show this is by showing that for every real number , we can find a number such that . We simply solve this equation for in terms of  For example, if , then this formula tells us this corresponds to the input    "
},
{
  "id": "subsec-algebraic_functions-9",
  "level": "2",
  "url": "sec-functions.html#subsec-algebraic_functions-9",
  "type": "Example",
  "number": "2.1.4",
  "title": "",
  "body": "  Find the domain and range of the function .    The domain of is because for any real number , is always well-defined. The codomain of this function is also because for any real number , is a real number. To find the range, we want to describe the set   Given a real number , we want to determine whether the equation can be solved for .  When , there is exactly one solution: .  When , there are two solutions: and .  When , there are no solutions because the square root of a negative number is not a real number.  This tells us the range of our function is the interval .   "
},
{
  "id": "subsec-comparing_functions-3",
  "level": "2",
  "url": "sec-functions.html#subsec-comparing_functions-3",
  "type": "Definition",
  "number": "2.1.5",
  "title": "Equality of Functions.",
  "body": " Equality of Functions   Two functions and are equal   Function  Equality  if for every , .  We write      Equality of functions  to indicate that and represent the same function.   "
},
{
  "id": "subsec-comparing_functions-4",
  "level": "2",
  "url": "sec-functions.html#subsec-comparing_functions-4",
  "type": "Example",
  "number": "2.1.6",
  "title": "",
  "body": "  The functions defined by and are equal.    The functions and have the same domain and codomain, so it makes sense to compare these functions. For every real number  and    "
},
{
  "id": "subsec-comparing_functions-5",
  "level": "2",
  "url": "sec-functions.html#subsec-comparing_functions-5",
  "type": "Example",
  "number": "2.1.7",
  "title": "",
  "body": "  The functions defined by and are not equal.    It suffices to find any element of the domain where the function values are not the same. The value of at is but the value of at is Since these are not the same, we conclude .   "
},
{
  "id": "def-graph_function",
  "level": "2",
  "url": "sec-functions.html#def-graph_function",
  "type": "Definition",
  "number": "2.1.8",
  "title": "Graph of a Function.",
  "body": " Graph of a Function   Assume . The graph of a function is the set of points    "
},
{
  "id": "thm-vertical_line_test",
  "level": "2",
  "url": "sec-functions.html#thm-vertical_line_test",
  "type": "Theorem",
  "number": "2.1.9",
  "title": "The Vertical Line Test.",
  "body": " The Vertical Line Test   An equation in the variables and is defines as a function of if and only if every vertical line intersects the graph of the relation in at most one point.   "
},
{
  "id": "subsec-graphing_functions-6",
  "level": "2",
  "url": "sec-functions.html#subsec-graphing_functions-6",
  "type": "Example",
  "number": "2.1.10",
  "title": "",
  "body": "  Consider the function defined by the rule .     Verify that is a function algebraically.    We interpret the algebraically as follows. From the , the graph of the vertical line is the set and the graph of is the set   To say these graphs intersect is to say there is a point in the intersection of these two sets. The condition for membership on the graph of determines the value of such a point and the definition of the graph of determines the -coordinate: . This tells us the line intersects the graph of at the single point .      Verify that is a function visually.    It is simpler to see that if we draw any vertical line to the right of the -axis, then there is exactly one point of intersection with the graph of .   The graph and .   The line y = x + 2 together with a dashed vertical line that crosses it once.   The graph shows the line on a grid with both axes running from to .  The line runs from the point to the point .  A dashed vertical line is drawn at , to the left of the -axis and between and , and it extends from the bottom to the top of the grid.  This vertical line meets the graph at exactly one point, which is marked and labeled .     f(x)=x+2        (a,a+2)          "
},
{
  "id": "subsec-graphing_functions-7",
  "level": "2",
  "url": "sec-functions.html#subsec-graphing_functions-7",
  "type": "Example",
  "number": "2.1.12",
  "title": "",
  "body": "  The equation does not define as a function of .    Recall that for every positive number , there are always two square roots: and . This tells us the ordered pairs and both satisfy the equation For example, the ordered pairs and satisfy Since the definition a requires that each element of the domain corresponds to exactly one element of the codomain, we see this cannot be a function. That is, equation fails the .   The graph of the equation and the line .   A parabola opening to the right with a dashed vertical line that crosses it at two points.   The graph of the equation is a curve with its vertex at the origin that opens to the right.  It consists of the upper branch and the lower branch , drawn for between 0 and 4 on a grid whose -values run from to .  A dashed vertical line at crosses the curve at two marked points, on the upper branch and on the lower branch.     f(x)=sqrt(x)  g(x)=-sqrt(x)         (1,1)    (1,-1)         "
},
{
  "id": "exercise-functions-domain_codomain_range-sqrt",
  "level": "2",
  "url": "sec-functions.html#exercise-functions-domain_codomain_range-sqrt",
  "type": "Exercise",
  "number": "2.1.4.1",
  "title": "",
  "body": "       "
},
{
  "id": "exercise-functions-domain_codomain_range-4",
  "level": "2",
  "url": "sec-functions.html#exercise-functions-domain_codomain_range-4",
  "type": "Exercise",
  "number": "2.1.4.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercise-functions-domain_codomain_range-5",
  "level": "2",
  "url": "sec-functions.html#exercise-functions-domain_codomain_range-5",
  "type": "Exercise",
  "number": "2.1.4.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-functions-2-3",
  "level": "2",
  "url": "sec-functions.html#exercises-functions-2-3",
  "type": "Exercise",
  "number": "2.1.4.4",
  "title": "",
  "body": "   ; .   "
},
{
  "id": "exercises-functions-2-4",
  "level": "2",
  "url": "sec-functions.html#exercises-functions-2-4",
  "type": "Exercise",
  "number": "2.1.4.5",
  "title": "",
  "body": "   ; .   "
},
{
  "id": "exercises-functions-2-5",
  "level": "2",
  "url": "sec-functions.html#exercises-functions-2-5",
  "type": "Exercise",
  "number": "2.1.4.6",
  "title": "",
  "body": "   ; .   "
},
{
  "id": "exercises-functions-3-3",
  "level": "2",
  "url": "sec-functions.html#exercises-functions-3-3",
  "type": "Exercise",
  "number": "2.1.4.7",
  "title": "",
  "body": "   A wave-shaped curve with a closed point at each end.   The graph is a smooth wave drawn on a grid with both axes running from to .  It begins at a closed point near in the second quadrant, falls to a lowest point near , passes through the origin, rises to a highest point near , and ends at a closed point near .     f(x)=sin(x)             "
},
{
  "id": "exercises-functions-3-4",
  "level": "2",
  "url": "sec-functions.html#exercises-functions-3-4",
  "type": "Exercise",
  "number": "2.1.4.8",
  "title": "",
  "body": "   A circle of radius 1 centered at the origin with four marked points.   The graph is a circle of radius 1 centered at the origin, drawn on a grid with both axes running from to .  The four points where the circle meets the axes, namely , , , and , are marked with closed points.                  "
},
{
  "id": "sec-transformations",
  "level": "1",
  "url": "sec-transformations.html",
  "type": "Section",
  "number": "2.2",
  "title": "Graph Transformations",
  "body": " Graph Transformations   Graphing arbitrary functions can be a difficult task and the general methods are beyond the scope of basic algebra. However, if we know the graph of a function, , and we can write another function, , in terms of in a specific way, then we can use the graph of to graph using transformations . In this section, we discuss three types of transformations: translation, scaling, and reflection.    Vertical Translation   Vertical Translation   Let be a positive number. We say the function is a vertical translation   Graph  Transformation  Vertical Translation  of the function if .   The graph of is obtained by shifting the graph of up the -axis by units.    The graph of is obtained by shifting the graph of down the -axis by -units.         Use the graph of to graph the functions and .    The graph of is obtained by shifting the graph of up the -axis by units, and the graph of is obtained by shifting the graph of down the -axis by 3 units.   Vertical translations of up by and down by .   Three parabolas of the same shape, one shifted up 2 units and one shifted down 3 units from the graph of y = x squared.   The blue parabola is the graph of , which opens upward with its vertex at the origin .  The red parabola is the graph of , which has the same shape and its vertex at the labelled point .  The green parabola is the graph of , which has the same shape and its vertex at the labelled point .  Each curve is drawn for from to , so the blue curve ends at , the red curve ends at , and the green curve ends at .     f(x)=x^2  g(x)=x^2+2  h(x)=x^2-3        y = f(x)  y = g(x)  y = h(x)  (0,0)  (0,2)  (0,-3)           Horizontal Translation   Horizontal Translation   Let be a positive number. We say the function is a horizontal translation   Graph  Transformation  Translation Horizontal  of the function if .   The graph of is obtained by shifting the graph of to the right along the -axis by units.    The graph of is obtained by shifting the graph of to the left along the -axis by -units.         Use the graph of to graph the functions and .    The graph of is obtained by translating the graph of to the left along the -axis by units, and the graph of is obtained by translating the graph of to the right along the -axis by 3 units.   Horizontal translation of to the left by and to the right by   Three parabolas of the same shape, one shifted left 2 units and one shifted right 3 units from the graph of y = x squared.   The blue parabola is the graph of , which opens upward with its vertex at the origin , and it is drawn for from to .  The red parabola is the graph of , which has the same shape and its vertex at the labelled point , and it is drawn for from to .  The green parabola is the graph of , which has the same shape and its vertex at the labelled point , and it is drawn for from to .  All three curves are cut off at height , which is the top of the grid.     f(x)=x^2  g(x)=(x+2)^2  h(x)=(x-3)^2        y = f(x)  y = g(x)  y = h(x)  (0,0)  (-2,0)  (3,0)           Vertical Scaling   Vertical Scaling   Let be a number. We say the function is a vertical scaling   Graph  Transformation  Vertical Scaling  of the function if or .   The graph of is obtained by stretching the graph of vertically by a factor of .    The graph of is obtained by compressing the graph of vertically by a factor of .         Use the graph of to graph the functions and .    The graph of is obtained by stretching the graph of vertically by a factor of , and the graph of is obtained by compressing the graph the graph of vertically by a factor of .   Vertical scaling of by and   Three parabolas with vertex at the origin, one narrower and one wider than the graph of y = x squared.   The blue parabola is the graph of , which opens upward with its vertex at the origin , and it passes through .  The red parabola is the graph of , which also has its vertex at the origin but is narrower than the blue parabola, and it reaches height at .  The green parabola is the graph of , which also has its vertex at the origin but is wider than the blue parabola, and it reaches height at .     f(x)=x^2  g(x)=2*x^2  h(x)=2\/3*x^2        y = f(x)  y = g(x)  y = h(x)  (0,0)           Reflection   Reflection   We say the function is a reflection   Graph  Transformation  Reflection  of if either or    The graph of is obtained by reflecting the graph of over the -axis.    The graph of is obtained by reflecting the graph of over the -axis.         Use the graph of to graph the functions and .    The graph of is obtained by reflecting the graph of over the -axis, and the graph of is obtained by reflecting the graph of over the -axis.   Reflection of across the -axis and -axis.   A square root curve with its reflections across the x-axis and across the y-axis.   The blue curve is the graph of , which starts at the origin and rises to the right, ending at .  The red curve is the graph of , which is the reflection of the blue curve across the -axis, so it starts at the origin and falls to the right, ending at .  The green curve is the graph of , which is the reflection of the blue curve across the -axis, so it starts at the origin and rises to the left, ending at .     f(x)=sqrt(x)  g(x)=-sqrt(x)  h(x)=sqrt(-x)        y = f(x)  y = g(x)  y = h(x)  (0,0)           Horizontal Scaling   Horizontal Scaling   Let be a number. We say the function is a horizontal scaling   Graph  Transformation  Horizontal Scaling  of the function if or .   The graph of is obtained by compressing the graph of horizontally by a factor of .    The graph of is obtained by stretching the graph of horizontally by a factor of .         Use the graph of to graph the functions and .    The graph of is obtained by compressing the graph of horizontally by a factor of , and the graph of is obtained by stretching the graph of horizontally by a factor of .   Horizontal scaling of by and   Three parabolas with vertex at the origin, one narrower and one wider than the graph of y = x squared.   The blue parabola is the graph of , which opens upward with its vertex at the origin , and it passes through .  The red parabola is the graph of , which also has its vertex at the origin but is narrower than the blue parabola, and it reaches height at .  The green parabola is the graph of , which also has its vertex at the origin but is wider than the blue parabola, and it reaches height at .     f(x)=x^2  g(x)=(2*x)^2  h(x)=(2\/3*x)^2        y = f(x)  y = g(x)  y = h(x)  (0,0)           Combining Graph Transformations  Most functions are obtained from a basic function using multiple transformations. When graphing a function, the order in which transformations are applied is important.   Graphing Functions using Transformations     Horizontal Translation  Scaling  Reflection  Vertical Translation        Use the graph of to graph the function .    We can graph by starting from the basic function and applying the following transformations:  Translate the graph of to the left by 3 to obtain the graph of .  Stretch the graph of vertically by a factor of 2 to obtain the graph of .  Translate the graph of down by 2 units to obtain the graph of .     The sequence of transformations to obtain the graph of from   Four parabolas showing y = x squared shifted left 3, stretched vertically by 2, and shifted down 2.   The blue parabola is the graph of , which opens upward with its vertex at the origin .  The green parabola is the graph of , which has the same shape and its vertex at the labelled point .  The red parabola is the graph of , which has the same vertex but is narrower than the green parabola.  The orange parabola is the graph of , which has the same shape as the red parabola and its vertex at the labelled point .  The curves are drawn between the horizontal grid lines and , and a legend at the lower right gives the equation for each colour.     f(x)=x^2  a(x)=(x+3)^2  b(x)=2*(x+3)^2  g(x)=2*(x+3)^2-2          y = f(x)  y = (x + 3)^2  y = 2(x+3)^2  y = g(x)  (0,0)  (-3,0)  (-3,-2)             Write down the graph transformations, in order, needed to graph the function using the graph of . For each transformation, indicate the intermediate function.      Use the graph of and your list above to graph       Write down the graph transformations, in order, needed to graph the function using the graph of . For each transformation, indicate the intermediate function.      Use the graph of and your list above to graph the function      "
},
{
  "id": "def-vertical_translation",
  "level": "2",
  "url": "sec-transformations.html#def-vertical_translation",
  "type": "Definition",
  "number": "2.2.1",
  "title": "Vertical Translation.",
  "body": " Vertical Translation   Let be a positive number. We say the function is a vertical translation   Graph  Transformation  Vertical Translation  of the function if .   The graph of is obtained by shifting the graph of up the -axis by units.    The graph of is obtained by shifting the graph of down the -axis by -units.      "
},
{
  "id": "subsec-vertical_translation-3",
  "level": "2",
  "url": "sec-transformations.html#subsec-vertical_translation-3",
  "type": "Example",
  "number": "2.2.2",
  "title": "",
  "body": "  Use the graph of to graph the functions and .    The graph of is obtained by shifting the graph of up the -axis by units, and the graph of is obtained by shifting the graph of down the -axis by 3 units.   Vertical translations of up by and down by .   Three parabolas of the same shape, one shifted up 2 units and one shifted down 3 units from the graph of y = x squared.   The blue parabola is the graph of , which opens upward with its vertex at the origin .  The red parabola is the graph of , which has the same shape and its vertex at the labelled point .  The green parabola is the graph of , which has the same shape and its vertex at the labelled point .  Each curve is drawn for from to , so the blue curve ends at , the red curve ends at , and the green curve ends at .     f(x)=x^2  g(x)=x^2+2  h(x)=x^2-3        y = f(x)  y = g(x)  y = h(x)  (0,0)  (0,2)  (0,-3)        "
},
{
  "id": "def-horizontal_translation",
  "level": "2",
  "url": "sec-transformations.html#def-horizontal_translation",
  "type": "Definition",
  "number": "2.2.4",
  "title": "Horizontal Translation.",
  "body": " Horizontal Translation   Let be a positive number. We say the function is a horizontal translation   Graph  Transformation  Translation Horizontal  of the function if .   The graph of is obtained by shifting the graph of to the right along the -axis by units.    The graph of is obtained by shifting the graph of to the left along the -axis by -units.      "
},
{
  "id": "subsec-horizontal_translation-3",
  "level": "2",
  "url": "sec-transformations.html#subsec-horizontal_translation-3",
  "type": "Example",
  "number": "2.2.5",
  "title": "",
  "body": "  Use the graph of to graph the functions and .    The graph of is obtained by translating the graph of to the left along the -axis by units, and the graph of is obtained by translating the graph of to the right along the -axis by 3 units.   Horizontal translation of to the left by and to the right by   Three parabolas of the same shape, one shifted left 2 units and one shifted right 3 units from the graph of y = x squared.   The blue parabola is the graph of , which opens upward with its vertex at the origin , and it is drawn for from to .  The red parabola is the graph of , which has the same shape and its vertex at the labelled point , and it is drawn for from to .  The green parabola is the graph of , which has the same shape and its vertex at the labelled point , and it is drawn for from to .  All three curves are cut off at height , which is the top of the grid.     f(x)=x^2  g(x)=(x+2)^2  h(x)=(x-3)^2        y = f(x)  y = g(x)  y = h(x)  (0,0)  (-2,0)  (3,0)        "
},
{
  "id": "def-vertical_scaling",
  "level": "2",
  "url": "sec-transformations.html#def-vertical_scaling",
  "type": "Definition",
  "number": "2.2.7",
  "title": "Vertical Scaling.",
  "body": " Vertical Scaling   Let be a number. We say the function is a vertical scaling   Graph  Transformation  Vertical Scaling  of the function if or .   The graph of is obtained by stretching the graph of vertically by a factor of .    The graph of is obtained by compressing the graph of vertically by a factor of .      "
},
{
  "id": "subsec-vertical_scaling-3",
  "level": "2",
  "url": "sec-transformations.html#subsec-vertical_scaling-3",
  "type": "Example",
  "number": "2.2.8",
  "title": "",
  "body": "  Use the graph of to graph the functions and .    The graph of is obtained by stretching the graph of vertically by a factor of , and the graph of is obtained by compressing the graph the graph of vertically by a factor of .   Vertical scaling of by and   Three parabolas with vertex at the origin, one narrower and one wider than the graph of y = x squared.   The blue parabola is the graph of , which opens upward with its vertex at the origin , and it passes through .  The red parabola is the graph of , which also has its vertex at the origin but is narrower than the blue parabola, and it reaches height at .  The green parabola is the graph of , which also has its vertex at the origin but is wider than the blue parabola, and it reaches height at .     f(x)=x^2  g(x)=2*x^2  h(x)=2\/3*x^2        y = f(x)  y = g(x)  y = h(x)  (0,0)        "
},
{
  "id": "def-reflection",
  "level": "2",
  "url": "sec-transformations.html#def-reflection",
  "type": "Definition",
  "number": "2.2.10",
  "title": "Reflection.",
  "body": " Reflection   We say the function is a reflection   Graph  Transformation  Reflection  of if either or    The graph of is obtained by reflecting the graph of over the -axis.    The graph of is obtained by reflecting the graph of over the -axis.      "
},
{
  "id": "subsec-reflection-3",
  "level": "2",
  "url": "sec-transformations.html#subsec-reflection-3",
  "type": "Example",
  "number": "2.2.11",
  "title": "",
  "body": "  Use the graph of to graph the functions and .    The graph of is obtained by reflecting the graph of over the -axis, and the graph of is obtained by reflecting the graph of over the -axis.   Reflection of across the -axis and -axis.   A square root curve with its reflections across the x-axis and across the y-axis.   The blue curve is the graph of , which starts at the origin and rises to the right, ending at .  The red curve is the graph of , which is the reflection of the blue curve across the -axis, so it starts at the origin and falls to the right, ending at .  The green curve is the graph of , which is the reflection of the blue curve across the -axis, so it starts at the origin and rises to the left, ending at .     f(x)=sqrt(x)  g(x)=-sqrt(x)  h(x)=sqrt(-x)        y = f(x)  y = g(x)  y = h(x)  (0,0)        "
},
{
  "id": "def-horizontal_scaling",
  "level": "2",
  "url": "sec-transformations.html#def-horizontal_scaling",
  "type": "Definition",
  "number": "2.2.13",
  "title": "Horizontal Scaling.",
  "body": " Horizontal Scaling   Let be a number. We say the function is a horizontal scaling   Graph  Transformation  Horizontal Scaling  of the function if or .   The graph of is obtained by compressing the graph of horizontally by a factor of .    The graph of is obtained by stretching the graph of horizontally by a factor of .      "
},
{
  "id": "subsec-horizontal_scaling-3",
  "level": "2",
  "url": "sec-transformations.html#subsec-horizontal_scaling-3",
  "type": "Example",
  "number": "2.2.14",
  "title": "",
  "body": "  Use the graph of to graph the functions and .    The graph of is obtained by compressing the graph of horizontally by a factor of , and the graph of is obtained by stretching the graph of horizontally by a factor of .   Horizontal scaling of by and   Three parabolas with vertex at the origin, one narrower and one wider than the graph of y = x squared.   The blue parabola is the graph of , which opens upward with its vertex at the origin , and it passes through .  The red parabola is the graph of , which also has its vertex at the origin but is narrower than the blue parabola, and it reaches height at .  The green parabola is the graph of , which also has its vertex at the origin but is wider than the blue parabola, and it reaches height at .     f(x)=x^2  g(x)=(2*x)^2  h(x)=(2\/3*x)^2        y = f(x)  y = g(x)  y = h(x)  (0,0)        "
},
{
  "id": "subsec-combining_graph_transformations-3",
  "level": "2",
  "url": "sec-transformations.html#subsec-combining_graph_transformations-3",
  "type": "Algorithm",
  "number": "2.2.16",
  "title": "Graphing Functions using Transformations.",
  "body": " Graphing Functions using Transformations     Horizontal Translation  Scaling  Reflection  Vertical Translation     "
},
{
  "id": "subsec-combining_graph_transformations-4",
  "level": "2",
  "url": "sec-transformations.html#subsec-combining_graph_transformations-4",
  "type": "Example",
  "number": "2.2.17",
  "title": "",
  "body": "  Use the graph of to graph the function .    We can graph by starting from the basic function and applying the following transformations:  Translate the graph of to the left by 3 to obtain the graph of .  Stretch the graph of vertically by a factor of 2 to obtain the graph of .  Translate the graph of down by 2 units to obtain the graph of .     The sequence of transformations to obtain the graph of from   Four parabolas showing y = x squared shifted left 3, stretched vertically by 2, and shifted down 2.   The blue parabola is the graph of , which opens upward with its vertex at the origin .  The green parabola is the graph of , which has the same shape and its vertex at the labelled point .  The red parabola is the graph of , which has the same vertex but is narrower than the green parabola.  The orange parabola is the graph of , which has the same shape as the red parabola and its vertex at the labelled point .  The curves are drawn between the horizontal grid lines and , and a legend at the lower right gives the equation for each colour.     f(x)=x^2  a(x)=(x+3)^2  b(x)=2*(x+3)^2  g(x)=2*(x+3)^2-2          y = f(x)  y = (x + 3)^2  y = 2(x+3)^2  y = g(x)  (0,0)  (-3,0)  (-3,-2)        "
},
{
  "id": "ex-transformations_cubic",
  "level": "2",
  "url": "sec-transformations.html#ex-transformations_cubic",
  "type": "Exercise",
  "number": "2.2.7.1",
  "title": "",
  "body": "  Write down the graph transformations, in order, needed to graph the function using the graph of . For each transformation, indicate the intermediate function.   "
},
{
  "id": "exercises-transformations-2",
  "level": "2",
  "url": "sec-transformations.html#exercises-transformations-2",
  "type": "Exercise",
  "number": "2.2.7.2",
  "title": "",
  "body": "  Use the graph of and your list above to graph    "
},
{
  "id": "exercises-transformations-3",
  "level": "2",
  "url": "sec-transformations.html#exercises-transformations-3",
  "type": "Exercise",
  "number": "2.2.7.3",
  "title": "",
  "body": "  Write down the graph transformations, in order, needed to graph the function using the graph of . For each transformation, indicate the intermediate function.   "
},
{
  "id": "exercises-transformations-4",
  "level": "2",
  "url": "sec-transformations.html#exercises-transformations-4",
  "type": "Exercise",
  "number": "2.2.7.4",
  "title": "",
  "body": "  Use the graph of and your list above to graph the function    "
},
{
  "id": "sec-symmetry",
  "level": "1",
  "url": "sec-symmetry.html",
  "type": "Section",
  "number": "2.3",
  "title": "Symmetry",
  "body": " Symmetry   Intuitively, an object is symmetric if there is some line that divides the object into two (or more) pieces that are mirror images of one another. In this section, we utilize the methods in to detect two types of symmetry mathematically.    Symmetry about the -axis  The first type of symmetry we are interested in is symmetry about the -axis in the plane. We begin with the intuitive understanding of this symmetry, and formalize a concrete method for detecting it algebraically.    We say a function has -axis symmetry   Function  Symmetry  -axis  if the -axis divides the graph into two pieces that are mirror images of one another.    For example, consider the graph of . The graph intersects the -axis at the point . If we cut the parabola in half at this point, then we get two pieces. We distinguish the two halves by coloring the left-hand side red and the right-hand side blue.   The graph of cut in half at .   A parabola opening upward with its left half drawn in red and its right half drawn in blue.   The graph of is drawn on a grid with running from to and running from 0 to 4.  The part of the curve to the left of the -axis is red and the part to the right is blue.  The two halves meet at the marked point , and the halves reach a height of 4 at and respectively.     f(x)=x^2             To say these are mirror images of one another, means if we reflect the graph across the -axis, then we obtain the same graph just with the colors switched.   The reflection of across the -axis.   A parabola opening upward with its left half drawn in blue and its right half drawn in red.   The graph of is drawn on a grid with running from to and running from 0 to 4.  The part of the curve to the left of the -axis is blue and the part to the right is red, so the colors are switched relative to the previous figure while the shape of the curve is unchanged.  The two halves meet at the marked point .     f(x)=x^2             Had we not colored the two pieces, we would be unable to tell which one is which. We say the graph is invariant   Invariant  under reflection across the -axis to mean the original graph and its reflection across the -axis are the same. This observation allows us to rephrase in terms of reflections.    The function has -axis symmetry if it is invariant under reflection across the -axis.    The characterization of -axis symmetry above is purely geometric. Just like the intuitive understanding of symmetry, it can be difficult to verify whether two pictures are actually the same. Fortunately, the language of graph transformations provides us a dictionary between algebraic statements and geometric statements.   Even Function   A function is even   Function  Even  if for every ,       The function has -axis symmetry if and only if is even.    The algebraic condition allows us to easily verify our intuition about images concretely.    Verify the function has -axis symmetry.    If we ask a utility like a graphing calculator to graph this function for us, we would see this function appears to be symmetric about the -axis.   The graph of   A W-shaped curve that is symmetric about the y-axis.   The graph of is drawn on a grid with both axes running from to .  The curve crosses the -axis at , , , and and crosses the -axis at , which lies on the top edge of the grid.  It has two lowest points, one on each side of the -axis, at about where is about .  The two sides are mirror images across the -axis, and each side leaves the top of the grid at about .     f(x)=x^4-5*x^2+4           To verify our intuition, we just need to check Therefore has -axis symmetry.      Origin Symmetry  The second type of symmetry we consider is slightly more subtle than -axis symmetry.    We say a function is symmetric about the origin   Function  Symmetry  Origin  if the graph of is invariant under rotation by 180 degrees.    To understand this type of symmetry, consider the graph of with the origin and another marked point.   The graph of   The graph of the cubic y = x^3 with the origin and the point (1,1) marked.   The graph of is drawn on a grid with both axes running from to .  The curve rises from the lower left to the upper right and passes through the origin, which is marked and labeled .  A second point on the curve, , is marked but not labeled.  The curve leaves the grid at the bottom near and at the top near .     f(x)=x^3        (0,0)         We can see what happens as we rotate the graph around the origin in the animation below. Note the rotation does not change the shape of the graph, so the distance from the marked point to the origin stays the same.   Rotation of 180 degrees counter-clockwise   An animation of the graph of y = x^3 rotating 180 degrees counter-clockwise about the origin.   The animation begins with the graph of on a grid, with the origin labeled and a marked point on the graph.  A dashed line segment joins the origin to the marked point. As the graph turns counter-clockwise about the origin, the marked point moves along a dashed circular arc, and the segment turns with it.  After a rotation of , the marked point has moved to in the third quadrant and the graph is back in its original position.     The path the marked point follows through the rotation traces out a piece of a circle. Plotting the entirety of this circle, we can see the starting and ending location of the marked point create a diameter.   The graph of with a marked point and the rotation of that point by   The graph of y = x^3 and a circle about the origin, with a dashed diameter joining two marked points.   The graph of is drawn on a grid with both axes running from to , along with a black circle of radius centered at the origin.  The graph meets the circle at the marked points and .  A dashed line segment joins these two points and passes through the origin, which is marked and labeled , so the segment is a diameter of the circle.     f(x)=x^3           (0,0)        Assume the original point has coordinates and its rotation by has coordinates . Since the midpoint of the diameter is , we know that and . Solve the first equation for in terms of  The second coordinate is then Rewriting this in function notation, this tells us This provides us with an algebraic condition for testing origin symmetry.   Odd Function   A function is odd   Function  odd  if for every ,       The function has origin symmetry if and only if is odd.      Verify the function has origin symmetry.    If we ask a utility like a graphing calculator to graph this function for us, we would see this function appears to be symmetric about the origin.   The graph of   An S-shaped cubic curve that is symmetric about the origin.   The graph of is drawn on a grid with both axes running from to .  The curve crosses the -axis at , , and .  It rises to a highest point of about 3 near , falls to a lowest point of about near , and then rises again.  The curve leaves the grid at the bottom near and at the top near .     f(x)=x^3-4*x           To verify our intuition, we just need to check Therefore has origin symmetry.       Determine whether the following functions have -axis symmetry, origin symmetry, or neither.                                "
},
{
  "id": "def-y_axis_symmetry",
  "level": "2",
  "url": "sec-symmetry.html#def-y_axis_symmetry",
  "type": "Definition",
  "number": "2.3.1",
  "title": "",
  "body": "  We say a function has -axis symmetry   Function  Symmetry  -axis  if the -axis divides the graph into two pieces that are mirror images of one another.   "
},
{
  "id": "fig-halved_parabola",
  "level": "2",
  "url": "sec-symmetry.html#fig-halved_parabola",
  "type": "Figure",
  "number": "2.3.2",
  "title": "",
  "body": " The graph of cut in half at .   A parabola opening upward with its left half drawn in red and its right half drawn in blue.   The graph of is drawn on a grid with running from to and running from 0 to 4.  The part of the curve to the left of the -axis is red and the part to the right is blue.  The two halves meet at the marked point , and the halves reach a height of 4 at and respectively.     f(x)=x^2            "
},
{
  "id": "fig-reflected_parabola",
  "level": "2",
  "url": "sec-symmetry.html#fig-reflected_parabola",
  "type": "Figure",
  "number": "2.3.3",
  "title": "",
  "body": " The reflection of across the -axis.   A parabola opening upward with its left half drawn in blue and its right half drawn in red.   The graph of is drawn on a grid with running from to and running from 0 to 4.  The part of the curve to the left of the -axis is blue and the part to the right is red, so the colors are switched relative to the previous figure while the shape of the curve is unchanged.  The two halves meet at the marked point .     f(x)=x^2            "
},
{
  "id": "subsec-y_axis_symmetry-8",
  "level": "2",
  "url": "sec-symmetry.html#subsec-y_axis_symmetry-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "invariant "
},
{
  "id": "subsec-y_axis_symmetry-9",
  "level": "2",
  "url": "sec-symmetry.html#subsec-y_axis_symmetry-9",
  "type": "Theorem",
  "number": "2.3.4",
  "title": "",
  "body": "  The function has -axis symmetry if it is invariant under reflection across the -axis.   "
},
{
  "id": "def-even_function",
  "level": "2",
  "url": "sec-symmetry.html#def-even_function",
  "type": "Definition",
  "number": "2.3.5",
  "title": "Even Function.",
  "body": " Even Function   A function is even   Function  Even  if for every ,    "
},
{
  "id": "subsec-y_axis_symmetry-12",
  "level": "2",
  "url": "sec-symmetry.html#subsec-y_axis_symmetry-12",
  "type": "Theorem",
  "number": "2.3.6",
  "title": "",
  "body": "  The function has -axis symmetry if and only if is even.   "
},
{
  "id": "subsec-y_axis_symmetry-14",
  "level": "2",
  "url": "sec-symmetry.html#subsec-y_axis_symmetry-14",
  "type": "Example",
  "number": "2.3.7",
  "title": "",
  "body": "  Verify the function has -axis symmetry.    If we ask a utility like a graphing calculator to graph this function for us, we would see this function appears to be symmetric about the -axis.   The graph of   A W-shaped curve that is symmetric about the y-axis.   The graph of is drawn on a grid with both axes running from to .  The curve crosses the -axis at , , , and and crosses the -axis at , which lies on the top edge of the grid.  It has two lowest points, one on each side of the -axis, at about where is about .  The two sides are mirror images across the -axis, and each side leaves the top of the grid at about .     f(x)=x^4-5*x^2+4           To verify our intuition, we just need to check Therefore has -axis symmetry.   "
},
{
  "id": "subsec-origin_symmetry-3",
  "level": "2",
  "url": "sec-symmetry.html#subsec-origin_symmetry-3",
  "type": "Definition",
  "number": "2.3.9",
  "title": "",
  "body": "  We say a function is symmetric about the origin   Function  Symmetry  Origin  if the graph of is invariant under rotation by 180 degrees.   "
},
{
  "id": "fig-example_odd",
  "level": "2",
  "url": "sec-symmetry.html#fig-example_odd",
  "type": "Figure",
  "number": "2.3.10",
  "title": "",
  "body": " The graph of   The graph of the cubic y = x^3 with the origin and the point (1,1) marked.   The graph of is drawn on a grid with both axes running from to .  The curve rises from the lower left to the upper right and passes through the origin, which is marked and labeled .  A second point on the curve, , is marked but not labeled.  The curve leaves the grid at the bottom near and at the top near .     f(x)=x^3        (0,0)       "
},
{
  "id": "fig-rotation_cubic_animation",
  "level": "2",
  "url": "sec-symmetry.html#fig-rotation_cubic_animation",
  "type": "Figure",
  "number": "2.3.11",
  "title": "",
  "body": " Rotation of 180 degrees counter-clockwise   An animation of the graph of y = x^3 rotating 180 degrees counter-clockwise about the origin.   The animation begins with the graph of on a grid, with the origin labeled and a marked point on the graph.  A dashed line segment joins the origin to the marked point. As the graph turns counter-clockwise about the origin, the marked point moves along a dashed circular arc, and the segment turns with it.  After a rotation of , the marked point has moved to in the third quadrant and the graph is back in its original position.    "
},
{
  "id": "fig-rotation_cubic",
  "level": "2",
  "url": "sec-symmetry.html#fig-rotation_cubic",
  "type": "Figure",
  "number": "2.3.12",
  "title": "",
  "body": " The graph of with a marked point and the rotation of that point by   The graph of y = x^3 and a circle about the origin, with a dashed diameter joining two marked points.   The graph of is drawn on a grid with both axes running from to , along with a black circle of radius centered at the origin.  The graph meets the circle at the marked points and .  A dashed line segment joins these two points and passes through the origin, which is marked and labeled , so the segment is a diameter of the circle.     f(x)=x^3           (0,0)       "
},
{
  "id": "def-odd_function",
  "level": "2",
  "url": "sec-symmetry.html#def-odd_function",
  "type": "Definition",
  "number": "2.3.13",
  "title": "Odd Function.",
  "body": " Odd Function   A function is odd   Function  odd  if for every ,    "
},
{
  "id": "subsec-origin_symmetry-12",
  "level": "2",
  "url": "sec-symmetry.html#subsec-origin_symmetry-12",
  "type": "Theorem",
  "number": "2.3.14",
  "title": "",
  "body": "  The function has origin symmetry if and only if is odd.   "
},
{
  "id": "subsec-origin_symmetry-13",
  "level": "2",
  "url": "sec-symmetry.html#subsec-origin_symmetry-13",
  "type": "Example",
  "number": "2.3.15",
  "title": "",
  "body": "  Verify the function has origin symmetry.    If we ask a utility like a graphing calculator to graph this function for us, we would see this function appears to be symmetric about the origin.   The graph of   An S-shaped cubic curve that is symmetric about the origin.   The graph of is drawn on a grid with both axes running from to .  The curve crosses the -axis at , , and .  It rises to a highest point of about 3 near , falls to a lowest point of about near , and then rises again.  The curve leaves the grid at the bottom near and at the top near .     f(x)=x^3-4*x           To verify our intuition, we just need to check Therefore has origin symmetry.   "
},
{
  "id": "exercises-symmetry-2",
  "level": "2",
  "url": "sec-symmetry.html#exercises-symmetry-2",
  "type": "Exercise",
  "number": "2.3.3.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-symmetry-3",
  "level": "2",
  "url": "sec-symmetry.html#exercises-symmetry-3",
  "type": "Exercise",
  "number": "2.3.3.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-symmetry-4",
  "level": "2",
  "url": "sec-symmetry.html#exercises-symmetry-4",
  "type": "Exercise",
  "number": "2.3.3.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-symmetry-5",
  "level": "2",
  "url": "sec-symmetry.html#exercises-symmetry-5",
  "type": "Exercise",
  "number": "2.3.3.4",
  "title": "",
  "body": "      "
},
{
  "id": "sec-avg_roc",
  "level": "1",
  "url": "sec-avg_roc.html",
  "type": "Section",
  "number": "2.4",
  "title": "Measures of Change",
  "body": " Measures of Change   Functions are important tools in the application of mathematics because they allow us to formalize the relationship between two quantities. We are often interested in answering questions precisely about how the dependent variable responds to changes in the independent variable. While it is useful to be able to precisely quantify this relationship, it is often easier to understand these relationships visually. Our goal is to build a dictionary between the algebraic measures of change and the features of the graph.    Intervals of Increase and Decrease  The terms increasing and decreasing are useful qualitative descriptions of a function's behavior. A function is increasing if its -values increase as its -values increase and decreases if its -values decrease as its -values increase. This is easy to detect visually because either the height of the graph increases or decreases as you trace the graph from left to right.   Graphs of increasing and decreasing functions    An increasing function   A curve that starts at the origin and rises from left to right.   The graph is drawn on a grid with running from to and running from 0 to 5.  The curve is part of a parabola that starts at the origin and rises from left to right, becoming steeper as increases, until it leaves the top of the grid at about .  Nothing is drawn to the left of the -axis.     f(x)=x^2            A decreasing function   A curve that falls from left to right until it reaches the origin.   The graph is drawn on a grid with running from to and running from 0 to 5.  The curve is part of a parabola that enters the grid at the top at about , falls from left to right, and becomes less steep until it reaches the origin.  Nothing is drawn to the right of the -axis.     f(x)=x^2             Unfortunately, many interesting functions are not simply increasing or decreasing. Rather, most interesting functions have pieces that are increasing and pieces that are decreasing.   The graph of a function that is neither increasing nor decreasing   A curve with two peaks and two valleys that rises to the top of the grid on the right and enters from the bottom on the left.   The graph is a smooth curve drawn on a grid with both axes running from to .  It enters the grid at the bottom near and rises to a peak near .  It then falls through the point to a valley near , rises through the origin to a peak near , and falls through to a valley near .  Finally it rises through and leaves the grid at the top near .     f(x)=x^5-5*x^3+4*x           For this reason, we define increasing and decreasing on an interval to provide the flexibility to describe a range of interesting functions.    Assume and . We say the function is    increasing   Function  Increasing  on the interval if for every ,      decreasing   Function  Decreasing  on the interval if for every ,        Points where the graph changes between increasing and decreasing are often interesting features of the graph. These points are known collectively as local extrema .  Function  Local Extrema      Assume . The function has a local maximum   Function  Local Maximum  at if there exist values such that    is increasing on the interval , and     is decreasing on the interval .     We say is a local maximum value   Function  Local Maximum Value        Assume . The function has a local minimum   Function  Local Minimum  at if there exist values such that    is decreasing on the interval , and     is increasing on the interval .     We say is a local minimum value   Function  Local Minimum Value        Use the following graph to find the intervals of increase and decrease. Identify all local extrema.   The graph of   A curve with two peaks and two valleys that rises to the top of the grid on the right and enters from the bottom on the left.   The graph is a smooth curve drawn on a grid with both axes running from to .  It enters the grid at the bottom near and rises to a peak near .  It then falls through the point to a valley near , rises through the origin to a peak near , and falls through to a valley near .  Finally it rises through and leaves the grid at the top near .  The four turning points are marked and labeled for the first peak on the left, for the first valley, for the second peak, and for the second valley.     f(x)=x^5-5*x^3+4*x       (a,f(a))    (b,f(b))    (c,f(c))    (d,f(d))          The graph of is increasing on the intervals    ,     , and        The graph of is decreasing on the intervals    , and          The points and are local maxima and the points and are local minima.      Average Rate of Change  The rate at which changes as changes is a quantitative measure of change. Suppose we have the following data about a five hour road trip.   Distance Driven as a Function of Time    Time  Miles Driven    12:00 PM     1:00 PM     2:00 PM     3:00 PM     4:00 PM     5:00 PM      While we cannot pinpoint exactly how fast the car was moving at any given time, we can use this data to give a rough estimate for the speed of the car over a period of time. If we wanted to estimate the speed of the car over the two hour period from 3:00 PM until 5:00 PM, we could take the distance traveled and divide it by the number of hours traveled to obtain This represents the average speed of the car during this period of time. This idea generalizes to arbitrary functions naturally.   The Average Rate of Change   Assume is a function and the domain of contains the interval . The average rate of change   Function  Average Rate of Change  of on the interval is       An object is thrown straight up in the air. The object reaches a maximum height of 1 meter after 1 second, and returns to the thrower's hand after 2 seconds. The function models the height of the object in meters as a function of seconds.   The graph of   An arch-shaped curve that starts at the origin, peaks at (1,1), and returns to the horizontal axis at (2,0).   The graph of is drawn for between 0 and 2 on a grid whose horizontal and vertical axes both run from 0 to 2.  The curve starts at the marked point , rises to its highest marked point , and falls back to the marked point .  The curve is symmetric about the vertical line .     h(x)=-x^2+2*x       (0,0)    (2,0)    (1,1)           What is the average rate of change for the function on the interval ? Interpret the meaning of this number.    Using , the average rate of change on the interval is This tells us the object is moving up at an average rate of 1 meter per second.      What is the average rate of change for the function on the interval ? Interpret the meaning of this number.    Using , the average rate of change on the interval is This tells us the object is falling back at an average rate of 1 meter per second.      What is the average rate of change for the function on the interval ?    Using , the average rate of change on the interval is We can interpret this as saying the object climbs and falls at the same speed.        Find the average rate of change for the given function over the given interval.      ;        ;        ;       Use the graph of the function below to find the intervals of increase, decrease, and local extrema.   The graph of   A curve that rises to a peak at (-1,12), falls to a valley at (2,-15), and then rises again.   The graph of is drawn on a grid with both axes running from to and grid lines every 5 units.  The curve enters the grid at the bottom near , crosses the -axis near , and rises to the marked point , where it turns downward.  It then passes through on the -axis, crosses the -axis near , and reaches the marked point , where it turns upward.  From there it rises, crossing the -axis near and leaving the grid at the top near .     f(x)=2*x^3-3*x^2-12*x+5       (-1,12)    (2,-15)           "
},
{
  "id": "fig-monotone",
  "level": "2",
  "url": "sec-avg_roc.html#fig-monotone",
  "type": "Figure",
  "number": "2.4.1",
  "title": "",
  "body": " Graphs of increasing and decreasing functions    An increasing function   A curve that starts at the origin and rises from left to right.   The graph is drawn on a grid with running from to and running from 0 to 5.  The curve is part of a parabola that starts at the origin and rises from left to right, becoming steeper as increases, until it leaves the top of the grid at about .  Nothing is drawn to the left of the -axis.     f(x)=x^2            A decreasing function   A curve that falls from left to right until it reaches the origin.   The graph is drawn on a grid with running from to and running from 0 to 5.  The curve is part of a parabola that enters the grid at the top at about , falls from left to right, and becomes less steep until it reaches the origin.  Nothing is drawn to the right of the -axis.     f(x)=x^2            "
},
{
  "id": "fig-non_monotone",
  "level": "2",
  "url": "sec-avg_roc.html#fig-non_monotone",
  "type": "Figure",
  "number": "2.4.2",
  "title": "",
  "body": " The graph of a function that is neither increasing nor decreasing   A curve with two peaks and two valleys that rises to the top of the grid on the right and enters from the bottom on the left.   The graph is a smooth curve drawn on a grid with both axes running from to .  It enters the grid at the bottom near and rises to a peak near .  It then falls through the point to a valley near , rises through the origin to a peak near , and falls through to a valley near .  Finally it rises through and leaves the grid at the top near .     f(x)=x^5-5*x^3+4*x          "
},
{
  "id": "subsec-intervals_of_increase_and_decrease-7",
  "level": "2",
  "url": "sec-avg_roc.html#subsec-intervals_of_increase_and_decrease-7",
  "type": "Definition",
  "number": "2.4.3",
  "title": "",
  "body": "  Assume and . We say the function is    increasing   Function  Increasing  on the interval if for every ,      decreasing   Function  Decreasing  on the interval if for every ,       "
},
{
  "id": "subsec-intervals_of_increase_and_decrease-8",
  "level": "2",
  "url": "sec-avg_roc.html#subsec-intervals_of_increase_and_decrease-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "local extrema "
},
{
  "id": "subsec-intervals_of_increase_and_decrease-9",
  "level": "2",
  "url": "sec-avg_roc.html#subsec-intervals_of_increase_and_decrease-9",
  "type": "Definition",
  "number": "2.4.4",
  "title": "",
  "body": "  Assume . The function has a local maximum   Function  Local Maximum  at if there exist values such that    is increasing on the interval , and     is decreasing on the interval .     We say is a local maximum value   Function  Local Maximum Value     "
},
{
  "id": "subsec-intervals_of_increase_and_decrease-10",
  "level": "2",
  "url": "sec-avg_roc.html#subsec-intervals_of_increase_and_decrease-10",
  "type": "Definition",
  "number": "2.4.5",
  "title": "",
  "body": "  Assume . The function has a local minimum   Function  Local Minimum  at if there exist values such that    is decreasing on the interval , and     is increasing on the interval .     We say is a local minimum value   Function  Local Minimum Value     "
},
{
  "id": "subsec-intervals_of_increase_and_decrease-11",
  "level": "2",
  "url": "sec-avg_roc.html#subsec-intervals_of_increase_and_decrease-11",
  "type": "Example",
  "number": "2.4.6",
  "title": "",
  "body": "  Use the following graph to find the intervals of increase and decrease. Identify all local extrema.   The graph of   A curve with two peaks and two valleys that rises to the top of the grid on the right and enters from the bottom on the left.   The graph is a smooth curve drawn on a grid with both axes running from to .  It enters the grid at the bottom near and rises to a peak near .  It then falls through the point to a valley near , rises through the origin to a peak near , and falls through to a valley near .  Finally it rises through and leaves the grid at the top near .  The four turning points are marked and labeled for the first peak on the left, for the first valley, for the second peak, and for the second valley.     f(x)=x^5-5*x^3+4*x       (a,f(a))    (b,f(b))    (c,f(c))    (d,f(d))          The graph of is increasing on the intervals    ,     , and        The graph of is decreasing on the intervals    , and          The points and are local maxima and the points and are local minima.   "
},
{
  "id": "subsec-average_rate_of_change-3",
  "level": "2",
  "url": "sec-avg_roc.html#subsec-average_rate_of_change-3",
  "type": "Table",
  "number": "2.4.8",
  "title": "Distance Driven as a Function of Time",
  "body": " Distance Driven as a Function of Time    Time  Miles Driven    12:00 PM     1:00 PM     2:00 PM     3:00 PM     4:00 PM     5:00 PM     "
},
{
  "id": "def-average_rate_of_change",
  "level": "2",
  "url": "sec-avg_roc.html#def-average_rate_of_change",
  "type": "Definition",
  "number": "2.4.9",
  "title": "The Average Rate of Change.",
  "body": " The Average Rate of Change   Assume is a function and the domain of contains the interval . The average rate of change   Function  Average Rate of Change  of on the interval is    "
},
{
  "id": "subsec-average_rate_of_change-6",
  "level": "2",
  "url": "sec-avg_roc.html#subsec-average_rate_of_change-6",
  "type": "Example",
  "number": "2.4.10",
  "title": "",
  "body": "  An object is thrown straight up in the air. The object reaches a maximum height of 1 meter after 1 second, and returns to the thrower's hand after 2 seconds. The function models the height of the object in meters as a function of seconds.   The graph of   An arch-shaped curve that starts at the origin, peaks at (1,1), and returns to the horizontal axis at (2,0).   The graph of is drawn for between 0 and 2 on a grid whose horizontal and vertical axes both run from 0 to 2.  The curve starts at the marked point , rises to its highest marked point , and falls back to the marked point .  The curve is symmetric about the vertical line .     h(x)=-x^2+2*x       (0,0)    (2,0)    (1,1)           What is the average rate of change for the function on the interval ? Interpret the meaning of this number.    Using , the average rate of change on the interval is This tells us the object is moving up at an average rate of 1 meter per second.      What is the average rate of change for the function on the interval ? Interpret the meaning of this number.    Using , the average rate of change on the interval is This tells us the object is falling back at an average rate of 1 meter per second.      What is the average rate of change for the function on the interval ?    Using , the average rate of change on the interval is We can interpret this as saying the object climbs and falls at the same speed.    "
},
{
  "id": "exercises-avg_roc-2",
  "level": "2",
  "url": "sec-avg_roc.html#exercises-avg_roc-2",
  "type": "Exercise",
  "number": "2.4.3.1",
  "title": "",
  "body": "   ;    "
},
{
  "id": "exercises-avg_roc-3",
  "level": "2",
  "url": "sec-avg_roc.html#exercises-avg_roc-3",
  "type": "Exercise",
  "number": "2.4.3.2",
  "title": "",
  "body": "   ;    "
},
{
  "id": "exercises-avg_roc-4",
  "level": "2",
  "url": "sec-avg_roc.html#exercises-avg_roc-4",
  "type": "Exercise",
  "number": "2.4.3.3",
  "title": "",
  "body": "   ;    "
},
{
  "id": "exercises-avg_roc-5",
  "level": "2",
  "url": "sec-avg_roc.html#exercises-avg_roc-5",
  "type": "Exercise",
  "number": "2.4.3.4",
  "title": "",
  "body": "  Use the graph of the function below to find the intervals of increase, decrease, and local extrema.   The graph of   A curve that rises to a peak at (-1,12), falls to a valley at (2,-15), and then rises again.   The graph of is drawn on a grid with both axes running from to and grid lines every 5 units.  The curve enters the grid at the bottom near , crosses the -axis near , and rises to the marked point , where it turns downward.  It then passes through on the -axis, crosses the -axis near , and reaches the marked point , where it turns upward.  From there it rises, crossing the -axis near and leaving the grid at the top near .     f(x)=2*x^3-3*x^2-12*x+5       (-1,12)    (2,-15)         "
},
{
  "id": "sec-polynomial_functions",
  "level": "1",
  "url": "sec-polynomial_functions.html",
  "type": "Section",
  "number": "3.1",
  "title": "Polynomial Functions",
  "body": " Polynomial Functions   The simplest algebraic functions are constructed using the operations of addition and multiplication with a variable. While simple to construct, it is often difficult or even impossible to answer basic questions about these functions in general. However, these functions are extraordinarily important in nearly every branch of mathematics. We discuss foundational results about general polynomials in this section, and specialize to some easy to classify cases in the later sections.    Roots of Polynomials   Polynomial Function   A polynomial function   Function  Polynomial  in the variable is a function of the form where is an integer, are numbers and .  We say is a polynomial of degree   Function  Polynomial  Degree   and write .     Degree of a polynomial  The numbers are called the coefficient   Function  Polynomial  Coefficient  of , respectively.    Polynomial functions are most interesting because they are relatively simple functions that allow us to model real world phenomena.   Assume an object is thrown straight up in the air. If we let denote the distance from the thrower's hand to the ground when the object is released, and let denote the velocity of the object in meters\/second as it leaves the thrower's hand, then the height of the object as a function of time can be expressed using the polynomial     How long will it take for the object to return to the hand of the thrower?   To answer this question, we want the solutions to the equation If we subtract from both sides of the equation, then it is equivalent to find solutions to the polynomial equation Questions of this type arise frequently when discussing polynomials.   Root   A root   Function  Polynomial  Root  of the polynomial is a number, , such that     Questions about roots of polynomials have been posed and studied for millenia. The most important result about roots of polynomials is the following.   The Fundamental Theorem of Algebra  Carl Friedrich Gauss   Given a polynomial of degree , there exist a constant and roots such that We call this expression the factorization   Function  Polynomial  Factorization  of the polynomial .         Up to the constant , the factorization in is unique.    The roots of the polynomial are and . Use this information to factor .    Knowing the two roots of provides the factorization However, it is more convenient to distribute the to the term and write Even though these factorizations are not strictly identical, we consider these factorizations to be equivalent since they both convey that the roots of the polynomial are and .      Multiplicity of Roots  Another important observation is the roots in the list may not necessarily be distinct.    Assume is a polynomial of degree and is a root of . The multiplicity of , is the number of times of times appears in the factorization of .      Write down the roots of the polynomial . For each root, determine its multiplicity.    The polynomial has roots , , and . We say the root has multiplicity and the root has multiplicity . This allows us to say that the polynomial has three roots counting multiplicity.      Complex Roots  Finally, we note the roots of a polynomial may not always be real numbers. For example, the polynomial does not have any real roots because every real number, , satisfies and thus        The imaginary unit     The Imaginary Unit The imaginary unit , , is defined to be one of the roots of the polynomial . In particular, or, equivalently, . It is common to write .    Since the roots and provide the factorization Numbers that involve arise frequently in the study of roots of polynomials of degree 2.   Complex Number   A complex number has the form , where and are real numbers. The set of all complex numbers is      The set of complex numbers       The number is a complex number.   It is important to note tells us that every polynomial of degree has precisely roots (counting multiplicities), some of which may not be real numbers. However, it does not tell us how to find those roots.    Rational Roots   Is there a formula to find all of the roots of the polynomial in terms of the coefficients?   In general, the answer to this question is deeply unsatisfying. We will find formulas for roots of polynomials of degree 1 in and of degree 2 in . While formulas exist for roots of polynomials of degree and degree , they are beyond the scope of this text. However, there are no such general formulas for polynomials of degree 5 and higher. This means we will need to develop other techniques for finding roots of polynomials. One very useful tool for finding roots of general polynomials is the rational root theorem.   The Rational Root Theorem   Assume with integers and . If and are integers and is a root of , then is a factor of and is a factor of .      Find all rational roots of .    The factors of are and ; the factors of are and . tells us there are eight possible rational roots of : We can check each of these by evaluating the function at these rational numbers. Therefore the only rational roots of the polynomial are and .       Use the to find all rational roots of the following polynomials.                                "
},
{
  "id": "subsec-roots_of_polynomials-2",
  "level": "2",
  "url": "sec-polynomial_functions.html#subsec-roots_of_polynomials-2",
  "type": "Definition",
  "number": "3.1.1",
  "title": "Polynomial Function.",
  "body": " Polynomial Function   A polynomial function   Function  Polynomial  in the variable is a function of the form where is an integer, are numbers and .  We say is a polynomial of degree   Function  Polynomial  Degree   and write .     Degree of a polynomial  The numbers are called the coefficient   Function  Polynomial  Coefficient  of , respectively.   "
},
{
  "id": "subsec-roots_of_polynomials-4",
  "level": "2",
  "url": "sec-polynomial_functions.html#subsec-roots_of_polynomials-4",
  "type": "Example",
  "number": "3.1.2",
  "title": "",
  "body": " Assume an object is thrown straight up in the air. If we let denote the distance from the thrower's hand to the ground when the object is released, and let denote the velocity of the object in meters\/second as it leaves the thrower's hand, then the height of the object as a function of time can be expressed using the polynomial   "
},
{
  "id": "subsec-roots_of_polynomials-5",
  "level": "2",
  "url": "sec-polynomial_functions.html#subsec-roots_of_polynomials-5",
  "type": "Question",
  "number": "3.1.3",
  "title": "",
  "body": " How long will it take for the object to return to the hand of the thrower?  "
},
{
  "id": "subsec-roots_of_polynomials-7",
  "level": "2",
  "url": "sec-polynomial_functions.html#subsec-roots_of_polynomials-7",
  "type": "Definition",
  "number": "3.1.4",
  "title": "Root.",
  "body": " Root   A root   Function  Polynomial  Root  of the polynomial is a number, , such that    "
},
{
  "id": "thm-fundamental_theorem",
  "level": "2",
  "url": "sec-polynomial_functions.html#thm-fundamental_theorem",
  "type": "Theorem",
  "number": "3.1.5",
  "title": "The Fundamental Theorem of Algebra.",
  "body": " The Fundamental Theorem of Algebra  Carl Friedrich Gauss   Given a polynomial of degree , there exist a constant and roots such that We call this expression the factorization   Function  Polynomial  Factorization  of the polynomial .     "
},
{
  "id": "subsec-roots_of_polynomials-11",
  "level": "2",
  "url": "sec-polynomial_functions.html#subsec-roots_of_polynomials-11",
  "type": "Example",
  "number": "3.1.6",
  "title": "",
  "body": "  The roots of the polynomial are and . Use this information to factor .    Knowing the two roots of provides the factorization However, it is more convenient to distribute the to the term and write Even though these factorizations are not strictly identical, we consider these factorizations to be equivalent since they both convey that the roots of the polynomial are and .   "
},
{
  "id": "subsec-multiplicity_of_roots-3",
  "level": "2",
  "url": "sec-polynomial_functions.html#subsec-multiplicity_of_roots-3",
  "type": "Definition",
  "number": "3.1.7",
  "title": "",
  "body": "  Assume is a polynomial of degree and is a root of . The multiplicity of , is the number of times of times appears in the factorization of .   "
},
{
  "id": "subsec-multiplicity_of_roots-4",
  "level": "2",
  "url": "sec-polynomial_functions.html#subsec-multiplicity_of_roots-4",
  "type": "Example",
  "number": "3.1.8",
  "title": "",
  "body": "  Write down the roots of the polynomial . For each root, determine its multiplicity.    The polynomial has roots , , and . We say the root has multiplicity and the root has multiplicity . This allows us to say that the polynomial has three roots counting multiplicity.   "
},
{
  "id": "subsec-complex_roots-3",
  "level": "2",
  "url": "sec-polynomial_functions.html#subsec-complex_roots-3",
  "type": "Definition",
  "number": "3.1.9",
  "title": "",
  "body": "     The imaginary unit     The Imaginary Unit The imaginary unit , , is defined to be one of the roots of the polynomial . In particular, or, equivalently, . It is common to write .   "
},
{
  "id": "def-complex_number",
  "level": "2",
  "url": "sec-polynomial_functions.html#def-complex_number",
  "type": "Definition",
  "number": "3.1.10",
  "title": "Complex Number.",
  "body": " Complex Number   A complex number has the form , where and are real numbers. The set of all complex numbers is      The set of complex numbers     "
},
{
  "id": "subsec-complex_roots-6",
  "level": "2",
  "url": "sec-polynomial_functions.html#subsec-complex_roots-6",
  "type": "Example",
  "number": "3.1.11",
  "title": "",
  "body": " The number is a complex number.  "
},
{
  "id": "subsec-rational_roots-2",
  "level": "2",
  "url": "sec-polynomial_functions.html#subsec-rational_roots-2",
  "type": "Question",
  "number": "3.1.12",
  "title": "",
  "body": " Is there a formula to find all of the roots of the polynomial in terms of the coefficients?  "
},
{
  "id": "thm-rational_root",
  "level": "2",
  "url": "sec-polynomial_functions.html#thm-rational_root",
  "type": "Theorem",
  "number": "3.1.13",
  "title": "The Rational Root Theorem.",
  "body": " The Rational Root Theorem   Assume with integers and . If and are integers and is a root of , then is a factor of and is a factor of .   "
},
{
  "id": "example-rational_root",
  "level": "2",
  "url": "sec-polynomial_functions.html#example-rational_root",
  "type": "Example",
  "number": "3.1.14",
  "title": "",
  "body": "  Find all rational roots of .    The factors of are and ; the factors of are and . tells us there are eight possible rational roots of : We can check each of these by evaluating the function at these rational numbers. Therefore the only rational roots of the polynomial are and .   "
},
{
  "id": "exercises-polynomial_functions-2",
  "level": "2",
  "url": "sec-polynomial_functions.html#exercises-polynomial_functions-2",
  "type": "Exercise",
  "number": "3.1.5.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-polynomial_functions-3",
  "level": "2",
  "url": "sec-polynomial_functions.html#exercises-polynomial_functions-3",
  "type": "Exercise",
  "number": "3.1.5.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-polynomial_functions-4",
  "level": "2",
  "url": "sec-polynomial_functions.html#exercises-polynomial_functions-4",
  "type": "Exercise",
  "number": "3.1.5.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-polynomial_functions-5",
  "level": "2",
  "url": "sec-polynomial_functions.html#exercises-polynomial_functions-5",
  "type": "Exercise",
  "number": "3.1.5.4",
  "title": "",
  "body": "      "
},
{
  "id": "sec-division",
  "level": "1",
  "url": "sec-division.html",
  "type": "Section",
  "number": "3.2",
  "title": "Polynomial Division",
  "body": " Polynomial Division   Polynomial Long Division  Another method for finding roots that is often paired with is polynomial division. Besides finding roots, the method of polynomial division will be important in .  Recall that if we have an integer and a smaller integer, , then we can always find integers and with such that Long division provides a convenient method for finding and .   To divide by , we would perform the long division using the symbols to find .   For polynomials, the form is nearly identical, with numbers replaced by polynomials.   Polynomial Division   Assume and are polynomials with . There exist polynomials and with such that .  In analogy with the integers, we call the polynomials the dividend , the quotient , and the remainder , and we say that divided by is with remainder     Recall for integers and , we say that divides (or is a divisor of , or is a factor of ) if the remainder is zero is divided by . We use this same language for polynomials.    Assume and are polynomials. The polynomial  divides   Function  Polynomial  Divides  the polynomial if the remainder when is divided by is the zero polynomial, .    To understand how to perform division with polynomials, it is helpful to understand the division algorithm with numbers written in base . The four steps in the long division above are shorthand for the following equations. We arrive at the final answer by repeated substitution for the remainders starting with .     Long division with integers terminates because we reduce the number of digits in the remainder by at least one at each stage. Our goal will be similar for long division with polynomials, but we will reduce the degree of the remainder polynomial by at least one at every stage. The process terminates when the degree of the remainder is smaller than the degree of the divisor.  Divide the polynomial by the polynomial .    Write Starting from , substitute for the remainders Therefore divided by is with remainder .  We can also perform polynomial division using the same shorthand as we would for numbers. When performing polynomial division in this way, it is important to carefully distribute signs when subtracting.       Roots and Factors   Note that if we evaluate each of the polynomials at , then we find divided by is with remainder . Indeed, polynomial long division is a generalization of long division in base .   When paired with , polynomial long division is useful for factoring polynomials. The main tool is the following theorem.    The number is a root of the polynomial if and only if divides .      As we saw in , the polynomial has a root at and at . Use polynomial division to factor completely.    By , the polynomial divides  This allows us to write   Since and , we conclude that divides . This provides the factorization         Use the polynomial to answer the following questions.     Use the to list all possible rational roots of .      Use your list to find all the roots of .      Use the roots of to find its factorization.       Use the polynomial to answer the following questions.     Use the to list all possible rational roots of .      Use your list to find all rational roots of .      Using the rational roots, use polynomial division to factor as the product of a degree polynomial and a degree polynomial.      What can you say about the other roots of ?      "
},
{
  "id": "example-integer_division",
  "level": "2",
  "url": "sec-division.html#example-integer_division",
  "type": "Example",
  "number": "3.2.1",
  "title": "",
  "body": " To divide by , we would perform the long division using the symbols to find .  "
},
{
  "id": "thm-polynomial_division",
  "level": "2",
  "url": "sec-division.html#thm-polynomial_division",
  "type": "Theorem",
  "number": "3.2.2",
  "title": "Polynomial Division.",
  "body": " Polynomial Division   Assume and are polynomials with . There exist polynomials and with such that .  In analogy with the integers, we call the polynomials the dividend , the quotient , and the remainder , and we say that divided by is with remainder    "
},
{
  "id": "subsec-polynomial_long_division-8",
  "level": "2",
  "url": "sec-division.html#subsec-polynomial_long_division-8",
  "type": "Definition",
  "number": "3.2.3",
  "title": "",
  "body": "  Assume and are polynomials. The polynomial  divides   Function  Polynomial  Divides  the polynomial if the remainder when is divided by is the zero polynomial, .   "
},
{
  "id": "subsec-polynomial_long_division-10",
  "level": "2",
  "url": "sec-division.html#subsec-polynomial_long_division-10",
  "type": "Example",
  "number": "3.2.4",
  "title": "",
  "body": "  Long division with integers terminates because we reduce the number of digits in the remainder by at least one at each stage. Our goal will be similar for long division with polynomials, but we will reduce the degree of the remainder polynomial by at least one at every stage. The process terminates when the degree of the remainder is smaller than the degree of the divisor.  Divide the polynomial by the polynomial .    Write Starting from , substitute for the remainders Therefore divided by is with remainder .  We can also perform polynomial division using the same shorthand as we would for numbers. When performing polynomial division in this way, it is important to carefully distribute signs when subtracting.    "
},
{
  "id": "subsec-roots_and_factors-2",
  "level": "2",
  "url": "sec-division.html#subsec-roots_and_factors-2",
  "type": "Remark",
  "number": "3.2.5",
  "title": "",
  "body": " Note that if we evaluate each of the polynomials at , then we find divided by is with remainder . Indeed, polynomial long division is a generalization of long division in base .  "
},
{
  "id": "thm-root_div",
  "level": "2",
  "url": "sec-division.html#thm-root_div",
  "type": "Theorem",
  "number": "3.2.6",
  "title": "",
  "body": "  The number is a root of the polynomial if and only if divides .   "
},
{
  "id": "subsec-roots_and_factors-5",
  "level": "2",
  "url": "sec-division.html#subsec-roots_and_factors-5",
  "type": "Example",
  "number": "3.2.7",
  "title": "",
  "body": "  As we saw in , the polynomial has a root at and at . Use polynomial division to factor completely.    By , the polynomial divides  This allows us to write   Since and , we conclude that divides . This provides the factorization    "
},
{
  "id": "exercises-division-1",
  "level": "2",
  "url": "sec-division.html#exercises-division-1",
  "type": "Exercise",
  "number": "3.2.3.1",
  "title": "",
  "body": "  Use the polynomial to answer the following questions.     Use the to list all possible rational roots of .      Use your list to find all the roots of .      Use the roots of to find its factorization.    "
},
{
  "id": "exercises-division-2",
  "level": "2",
  "url": "sec-division.html#exercises-division-2",
  "type": "Exercise",
  "number": "3.2.3.2",
  "title": "",
  "body": "  Use the polynomial to answer the following questions.     Use the to list all possible rational roots of .      Use your list to find all rational roots of .      Using the rational roots, use polynomial division to factor as the product of a degree polynomial and a degree polynomial.      What can you say about the other roots of ?    "
},
{
  "id": "sec-linear_functions",
  "level": "1",
  "url": "sec-linear_functions.html",
  "type": "Section",
  "number": "3.3",
  "title": "Linear Functions",
  "body": " Linear Functions   In this section, we study a special kind of polynomial known as a linear function . As we will see, the name linear comes from the fact that the graph of such a function is always a line.    Linear Functions and Slope   Linear Function   A function is linear   Function  Linear  if the of is constant. That is, there exists a number such that for all numbers and  We call the number the slope   Function  Linear  Slope  of .    In order to find the equation of a linear function, it is enough to know the slope, , and the value of the function for a single -value. The simplest point to find is the : the -coordinate is and the -coordinate is . If we write , then by  We obtain the equation for the function by solving the equation for in terms of     The Slope-Intercept Form of a Line   The slope-intercept form of a linear function   Function  Linear  Slope-Intercept Form  is where is the slope or average rate of change of .  The number is the -coordinate of the  .      Graphing Linear Functions  Consider a linear function with . Recall that the graph of an equation consists of all points that are a solution to the equation . The graph of a linear equation is always a line. We can graph the equation by finding any two points on the line and drawing a line through them. In general, the two points that are simplest to find are the two intercepts.  We find the by substituting for and solving the resulting equation for      The of the linear function with is the point        Find the -intercept of the linear equation .    To find the -intercept of the linear equation , we substitute for to get Therefore the -intercept of the linear equation is the point .      Graph the equation .    In we found that is the -intercept for the function . The for the function is the point . To graph the equation , we simply need to plot these two points and draw a straight line through them.   The graph of .   A line that falls from left to right through two labelled points on the axes.   The graph of is a straight line on a coordinate grid from -5 to 5 on both axes. The line falls from left to right. The -intercept and the -intercept are marked with points and labelled. The line extends to the edges of the grid, passing through these two points.         (0,2)  (3,0)             Determine whether the equation represents a linear function of in terms of . If so, express the equation in the form . Otherwise, explain why the equation does not represent a linear function.    Determine whether the equation represents a linear function of in terms of . If so, express the equation in the form . Otherwise, explain why the equation does not represent a linear function.    Find the - and -intercepts of the linear equation and sketch the graph of the equation.    Match the following equations with their graphs.                         A horizontal line one unit above the x-axis.   The graph is a horizontal line on a coordinate grid from -5 to 5 on both axes. The line crosses the -axis at and extends across the full width of the grid, so it does not cross the -axis.              A line that falls from left to right and crosses the y-axis above the origin.   The graph is a single straight line on a coordinate grid from -5 to 5 on both axes. The line falls from left to right and crosses the -axis at and the -axis at . It runs from at the top edge of the grid to at the bottom edge.              A line that falls from left to right and crosses the y-axis below the origin.   The graph is a single straight line on a coordinate grid from -5 to 5 on both axes. The line falls from left to right and crosses the -axis at and the -axis at . It runs from at the left edge of the grid to at the bottom edge.                A horizontal line one unit below the x-axis.   The graph is a horizontal line on a coordinate grid from -5 to 5 on both axes. The line crosses the -axis at and extends across the full width of the grid, so it does not cross the -axis.              A line that rises from left to right and crosses the y-axis above the origin.   The graph is a single straight line on a coordinate grid from -5 to 5 on both axes. The line rises from left to right and crosses the -axis at and the -axis at . It runs from at the bottom edge of the grid to at the top edge.              A line that rises from left to right and crosses the y-axis below the origin.   The graph is a single straight line on a coordinate grid from -5 to 5 on both axes. The line rises from left to right and crosses the -axis at and the -axis at . It runs from at the bottom edge of the grid to at the right edge.                 "
},
{
  "id": "def-linear_function",
  "level": "2",
  "url": "sec-linear_functions.html#def-linear_function",
  "type": "Definition",
  "number": "3.3.1",
  "title": "Linear Function.",
  "body": " Linear Function   A function is linear   Function  Linear  if the of is constant. That is, there exists a number such that for all numbers and  We call the number the slope   Function  Linear  Slope  of .   "
},
{
  "id": "thm-slope_intercept",
  "level": "2",
  "url": "sec-linear_functions.html#thm-slope_intercept",
  "type": "Theorem",
  "number": "3.3.2",
  "title": "The Slope-Intercept Form of a Line.",
  "body": " The Slope-Intercept Form of a Line   The slope-intercept form of a linear function   Function  Linear  Slope-Intercept Form  is where is the slope or average rate of change of .  The number is the -coordinate of the  .   "
},
{
  "id": "thm-linear_x_intercept",
  "level": "2",
  "url": "sec-linear_functions.html#thm-linear_x_intercept",
  "type": "Theorem",
  "number": "3.3.3",
  "title": "",
  "body": "  The of the linear function with is the point    "
},
{
  "id": "example-x_intercept_2x_3y_6",
  "level": "2",
  "url": "sec-linear_functions.html#example-x_intercept_2x_3y_6",
  "type": "Example",
  "number": "3.3.4",
  "title": "",
  "body": "   Find the -intercept of the linear equation .    To find the -intercept of the linear equation , we substitute for to get Therefore the -intercept of the linear equation is the point .      Graph the equation .    In we found that is the -intercept for the function . The for the function is the point . To graph the equation , we simply need to plot these two points and draw a straight line through them.   The graph of .   A line that falls from left to right through two labelled points on the axes.   The graph of is a straight line on a coordinate grid from -5 to 5 on both axes. The line falls from left to right. The -intercept and the -intercept are marked with points and labelled. The line extends to the edges of the grid, passing through these two points.         (0,2)  (3,0)         "
},
{
  "id": "exercises-linear_functions-1",
  "level": "2",
  "url": "sec-linear_functions.html#exercises-linear_functions-1",
  "type": "Exercise",
  "number": "3.3.3.1",
  "title": "",
  "body": " Determine whether the equation represents a linear function of in terms of . If so, express the equation in the form . Otherwise, explain why the equation does not represent a linear function.  "
},
{
  "id": "exercises-linear_functions-2",
  "level": "2",
  "url": "sec-linear_functions.html#exercises-linear_functions-2",
  "type": "Exercise",
  "number": "3.3.3.2",
  "title": "",
  "body": " Determine whether the equation represents a linear function of in terms of . If so, express the equation in the form . Otherwise, explain why the equation does not represent a linear function.  "
},
{
  "id": "exercises-linear_functions-3",
  "level": "2",
  "url": "sec-linear_functions.html#exercises-linear_functions-3",
  "type": "Exercise",
  "number": "3.3.3.3",
  "title": "",
  "body": " Find the - and -intercepts of the linear equation and sketch the graph of the equation.  "
},
{
  "id": "exercises-linear_functions-4",
  "level": "2",
  "url": "sec-linear_functions.html#exercises-linear_functions-4",
  "type": "Exercise",
  "number": "3.3.3.4",
  "title": "",
  "body": " Match the following equations with their graphs.                         A horizontal line one unit above the x-axis.   The graph is a horizontal line on a coordinate grid from -5 to 5 on both axes. The line crosses the -axis at and extends across the full width of the grid, so it does not cross the -axis.              A line that falls from left to right and crosses the y-axis above the origin.   The graph is a single straight line on a coordinate grid from -5 to 5 on both axes. The line falls from left to right and crosses the -axis at and the -axis at . It runs from at the top edge of the grid to at the bottom edge.              A line that falls from left to right and crosses the y-axis below the origin.   The graph is a single straight line on a coordinate grid from -5 to 5 on both axes. The line falls from left to right and crosses the -axis at and the -axis at . It runs from at the left edge of the grid to at the bottom edge.                A horizontal line one unit below the x-axis.   The graph is a horizontal line on a coordinate grid from -5 to 5 on both axes. The line crosses the -axis at and extends across the full width of the grid, so it does not cross the -axis.              A line that rises from left to right and crosses the y-axis above the origin.   The graph is a single straight line on a coordinate grid from -5 to 5 on both axes. The line rises from left to right and crosses the -axis at and the -axis at . It runs from at the bottom edge of the grid to at the top edge.              A line that rises from left to right and crosses the y-axis below the origin.   The graph is a single straight line on a coordinate grid from -5 to 5 on both axes. The line rises from left to right and crosses the -axis at and the -axis at . It runs from at the bottom edge of the grid to at the right edge.               "
},
{
  "id": "sec-lines",
  "level": "1",
  "url": "sec-lines.html",
  "type": "Section",
  "number": "3.4",
  "title": "Representations of Lines",
  "body": " Representations of Lines   In the previous section, we encountered linear functions and saw that we can express these functions in the form . When we graphed a linear function, we used two points to determine the line that represents the graph. We can reverse this process to find a linear function. The first step is to determine the slope. In doing this, we will find two other representations for lines.    The Slope of a Line through two Points   The Slope of a Line   The slope   Line  Slope  of the line through the points and is provided that . The slope measures the rate of change in with respect to , as depicted in .     The slope of the line through the points and .   A line with a right triangle drawn between two points on it, showing the horizontal and vertical changes.   The picture shows a line that rises from left to right on a coordinate grid. Two points on the line are marked and labelled and , with the second point above and to the right of the first. A horizontal segment runs from the first point to the right, and a vertical segment rises from its right end to the second point, so the two segments and the line form a right triangle. The horizontal segment is labelled and the vertical segment is labelled . The values and are marked on the -axis, with the segment between them highlighted in green, and the values and are marked on the -axis, with the segment between them highlighted in red.             x_1  x_2  y_1  y_2  (x_1, y_1)  (x_2, y_2)                  x_2 - x_1  y_2 - y_1        In the definition of , we required that . While there is a line that passes through two distinct points with the same -coordinate, that line is a vertical line. Since a vertical line is not a function, the slope of a vertical line is undefined.   Suppose we know the slope, , and a point that lines on the line. We can use the fact that is a to determine the -intercept. We substitute for and for in the and solve for :     The -intercept of the line with slope through the point is        Find the slope of the line through the points and .    The slope of the line through the points and is This says when the -coordinate increases by 1, the -coordinate decreases by 1.      Find the equation of the line through the points and .    In Part , we saw the slope of the line is . If we use the point , then we can find the -intercept by solving This tells us the equation of the line through and is .  We could also have used the point to find an equation of the line. If we use the point , then the -intercept is given by solving We can see that no matter which point we use, we obtain the same .       The Point-Slope Form of a Line  Assume we know the slope, , of a line and a point, , on the line. Suppose is any other point on the line. Since the slope of the line is constant, we can write to find the next form of a line.   The Point-Slope Form of a Line   The point-slope form of the line   Line  Point-Slope Form  through the point with slope is     This form of a line is convenient to use when we know the slope of a line and a point on the line.    Find the using the point and the slope .    Using , the equation of the line through with slope is       Find an equation for the line that passes through the points and .    We can use the to find the line between the points and . First compute the slope of the line Use either of the two points to find the equation   While these equations may look different, we can compare them by placing them in . For the first equation, add to both sides to get and for the second, add to both sides to get In this form, we can see that these equations represent the same line.      The Standard Equation of a Line  So far, we have only been interested in working with lines with a well-defined slope. Sometimes, it is convenient to work with lines that may be vertical. The standard equation of a line allows us to do just that.   Standard Equation of a Line   The standard equation of a line   Equation  Line  Standard  in the variables and is where and are not both zero.     The standard equation of a line may not always represent as a function of ! If , then the standard equation of a line reduces to which is a vertical line.     Place the linear equation into standard form .    The equation can be placed in standard form as follows         Find the slope of the line through the points and .      Write the equation of the line through the points and in Point-Slope Form.      Write the equation of the line through the points and in Slope-Intercept Form.      Write the equation of the line through the points and in Standard Form.      Find the slope of the line represented by the equation .      You and a friend used the same parking garage. You parked your car for 2 hours and it cost . Your friend parked her car for 4 hours and it cost .     Let represent the number of hours of parking and let represent the cost. Assuming the relationship is linear, how much does parking cost per hour?      Find a linear function that models the cost of parking.      The garage charges a flat fee to enter the parking garage. How much is this fee?      "
},
{
  "id": "def-slope",
  "level": "2",
  "url": "sec-lines.html#def-slope",
  "type": "Definition",
  "number": "3.4.1",
  "title": "The Slope of a Line.",
  "body": " The Slope of a Line   The slope   Line  Slope  of the line through the points and is provided that . The slope measures the rate of change in with respect to , as depicted in .   "
},
{
  "id": "fig-slope",
  "level": "2",
  "url": "sec-lines.html#fig-slope",
  "type": "Figure",
  "number": "3.4.2",
  "title": "",
  "body": " The slope of the line through the points and .   A line with a right triangle drawn between two points on it, showing the horizontal and vertical changes.   The picture shows a line that rises from left to right on a coordinate grid. Two points on the line are marked and labelled and , with the second point above and to the right of the first. A horizontal segment runs from the first point to the right, and a vertical segment rises from its right end to the second point, so the two segments and the line form a right triangle. The horizontal segment is labelled and the vertical segment is labelled . The values and are marked on the -axis, with the segment between them highlighted in green, and the values and are marked on the -axis, with the segment between them highlighted in red.             x_1  x_2  y_1  y_2  (x_1, y_1)  (x_2, y_2)                  x_2 - x_1  y_2 - y_1      "
},
{
  "id": "subsec-slope_of_line_through_two_pts-4",
  "level": "2",
  "url": "sec-lines.html#subsec-slope_of_line_through_two_pts-4",
  "type": "Remark",
  "number": "3.4.3",
  "title": "",
  "body": " In the definition of , we required that . While there is a line that passes through two distinct points with the same -coordinate, that line is a vertical line. Since a vertical line is not a function, the slope of a vertical line is undefined.  "
},
{
  "id": "thm-point_slope_intercept",
  "level": "2",
  "url": "sec-lines.html#thm-point_slope_intercept",
  "type": "Theorem",
  "number": "3.4.4",
  "title": "",
  "body": "  The -intercept of the line with slope through the point is    "
},
{
  "id": "example-line_through_two_points",
  "level": "2",
  "url": "sec-lines.html#example-line_through_two_points",
  "type": "Example",
  "number": "3.4.5",
  "title": "",
  "body": "   Find the slope of the line through the points and .    The slope of the line through the points and is This says when the -coordinate increases by 1, the -coordinate decreases by 1.      Find the equation of the line through the points and .    In Part , we saw the slope of the line is . If we use the point , then we can find the -intercept by solving This tells us the equation of the line through and is .  We could also have used the point to find an equation of the line. If we use the point , then the -intercept is given by solving We can see that no matter which point we use, we obtain the same .    "
},
{
  "id": "thm-point_slope",
  "level": "2",
  "url": "sec-lines.html#thm-point_slope",
  "type": "Theorem",
  "number": "3.4.6",
  "title": "The Point-Slope Form of a Line.",
  "body": " The Point-Slope Form of a Line   The point-slope form of the line   Line  Point-Slope Form  through the point with slope is    "
},
{
  "id": "subsec-point_slope-5",
  "level": "2",
  "url": "sec-lines.html#subsec-point_slope-5",
  "type": "Example",
  "number": "3.4.7",
  "title": "",
  "body": "  Find the using the point and the slope .    Using , the equation of the line through with slope is    "
},
{
  "id": "subsec-point_slope-6",
  "level": "2",
  "url": "sec-lines.html#subsec-point_slope-6",
  "type": "Example",
  "number": "3.4.8",
  "title": "",
  "body": "  Find an equation for the line that passes through the points and .    We can use the to find the line between the points and . First compute the slope of the line Use either of the two points to find the equation   While these equations may look different, we can compare them by placing them in . For the first equation, add to both sides to get and for the second, add to both sides to get In this form, we can see that these equations represent the same line.   "
},
{
  "id": "def-linear_equation",
  "level": "2",
  "url": "sec-lines.html#def-linear_equation",
  "type": "Definition",
  "number": "3.4.9",
  "title": "Standard Equation of a Line.",
  "body": " Standard Equation of a Line   The standard equation of a line   Equation  Line  Standard  in the variables and is where and are not both zero.   "
},
{
  "id": "subsec-standard_eq_line-4",
  "level": "2",
  "url": "sec-lines.html#subsec-standard_eq_line-4",
  "type": "Warning",
  "number": "3.4.10",
  "title": "",
  "body": " The standard equation of a line may not always represent as a function of ! If , then the standard equation of a line reduces to which is a vertical line.  "
},
{
  "id": "subsec-standard_eq_line-5",
  "level": "2",
  "url": "sec-lines.html#subsec-standard_eq_line-5",
  "type": "Example",
  "number": "3.4.11",
  "title": "",
  "body": "  Place the linear equation into standard form .    The equation can be placed in standard form as follows    "
},
{
  "id": "exercises-lines-1",
  "level": "2",
  "url": "sec-lines.html#exercises-lines-1",
  "type": "Exercise",
  "number": "3.4.4.1",
  "title": "",
  "body": "  Find the slope of the line through the points and .   "
},
{
  "id": "exercises-lines-2",
  "level": "2",
  "url": "sec-lines.html#exercises-lines-2",
  "type": "Exercise",
  "number": "3.4.4.2",
  "title": "",
  "body": "  Write the equation of the line through the points and in Point-Slope Form.   "
},
{
  "id": "exercises-lines-3",
  "level": "2",
  "url": "sec-lines.html#exercises-lines-3",
  "type": "Exercise",
  "number": "3.4.4.3",
  "title": "",
  "body": "  Write the equation of the line through the points and in Slope-Intercept Form.   "
},
{
  "id": "exercises-lines-4",
  "level": "2",
  "url": "sec-lines.html#exercises-lines-4",
  "type": "Exercise",
  "number": "3.4.4.4",
  "title": "",
  "body": "  Write the equation of the line through the points and in Standard Form.   "
},
{
  "id": "exercises-lines-5",
  "level": "2",
  "url": "sec-lines.html#exercises-lines-5",
  "type": "Exercise",
  "number": "3.4.4.5",
  "title": "",
  "body": "  Find the slope of the line represented by the equation .   "
},
{
  "id": "exercises-lines-6",
  "level": "2",
  "url": "sec-lines.html#exercises-lines-6",
  "type": "Exercise",
  "number": "3.4.4.6",
  "title": "",
  "body": "  You and a friend used the same parking garage. You parked your car for 2 hours and it cost . Your friend parked her car for 4 hours and it cost .     Let represent the number of hours of parking and let represent the cost. Assuming the relationship is linear, how much does parking cost per hour?      Find a linear function that models the cost of parking.      The garage charges a flat fee to enter the parking garage. How much is this fee?    "
},
{
  "id": "sec-perp_parallel",
  "level": "1",
  "url": "sec-perp_parallel.html",
  "type": "Section",
  "number": "3.5",
  "title": "Parallel and Perpendicular Lines",
  "body": " Parallel and Perpendicular Lines   We have seen that a linear function is determined by a slope and a point. In this section, we extend the dictionary between algebra and geometry using two familiar geometric constructs: parallel and perpendicular lines.    Parallel Lines   Parallel Lines   Two lines in the Cartesian plane are said to be parallel   Line  Parallel  if they do not intersect.     Parallel lines.   Two parallel lines that both rise from left to right.   The picture shows two straight lines on a coordinate grid from -5 to 5 on both axes. Both lines rise from left to right at the same angle, with a slope of 1. One line passes through and , and the other passes through and . The lines are the same distance apart everywhere, and they never intersect.                 Two lines are parallel if and only if they have the same slope.      Determine whether the lines are parallel.    In order to determine whether these lines are parallel, we need to find the slope of each line. We do this by placing each line into slope-intercept form .  For the first line, This tells us the slope of the line is .  For the second line, This tells us the slope of the line is also . Therefore the lines and are parallel by .      Find the equation of the line parallel to that passes through the point . Write your answer in slope-intercept form .    First, find the slope of the line by placing the equation into . In this form, we see the slope of the line is .  By , the slope of a line parallel to is . Now we use point-slope form to write down a line with slope through the point : Finally, convert to slope-intercept form        Perpendicular Lines   Perpendicular Lines   Two lines are perpendicular   Line  Perpendicular  if they intersect at a right angle.     Perpendicular lines.   Two lines that cross at a right angle.   The picture shows two straight lines on a coordinate grid from -5 to 5 on both axes. One line rises from left to right with slope 1 and passes through and . The other line falls from left to right with slope and passes through and . The lines intersect at the point , where a small right-angle symbol marks that they meet at a right angle.                  Two lines are perpendicular if and only if the product of their slopes is .      Determine whether the lines are perpendicular.    First we place the lines in slope-intercept form to find the slopes. The first equation becomes In this form, we can read off the slope of the line as   The second equation becomes In this form, we can read off the slope of the line as .  Finally, to check whether these lines are parallel, we compute the product of these slopes. Since we conclude that these lines are perpendicular by .      Find the equation of a line perpendicular to that passes through the point . Write your answer in slope-intercept form .    First, place the line in slope-intercept form  We can read off the slope as from this equation.  To find the slope, , of a perpendicular line, tells us we must solve the equation for :   Using point-slope form , the equation of the line perpendicular to that passes through the point is Finally, we convert to slope-intercept form          Determine whether the given lines are parallel, perpendicular, or neither.     and .     and .     and .      Find the equation of the line parallel to that passes through the point .      Find the equation of the line perpendicular to that passes through the point .     "
},
{
  "id": "def-parallel",
  "level": "2",
  "url": "sec-perp_parallel.html#def-parallel",
  "type": "Definition",
  "number": "3.5.1",
  "title": "Parallel Lines.",
  "body": " Parallel Lines   Two lines in the Cartesian plane are said to be parallel   Line  Parallel  if they do not intersect.   "
},
{
  "id": "fig-parallel_lines",
  "level": "2",
  "url": "sec-perp_parallel.html#fig-parallel_lines",
  "type": "Figure",
  "number": "3.5.2",
  "title": "",
  "body": " Parallel lines.   Two parallel lines that both rise from left to right.   The picture shows two straight lines on a coordinate grid from -5 to 5 on both axes. Both lines rise from left to right at the same angle, with a slope of 1. One line passes through and , and the other passes through and . The lines are the same distance apart everywhere, and they never intersect.              "
},
{
  "id": "thm-parallel",
  "level": "2",
  "url": "sec-perp_parallel.html#thm-parallel",
  "type": "Theorem",
  "number": "3.5.3",
  "title": "",
  "body": "  Two lines are parallel if and only if they have the same slope.   "
},
{
  "id": "subsec-parallel-5",
  "level": "2",
  "url": "sec-perp_parallel.html#subsec-parallel-5",
  "type": "Example",
  "number": "3.5.4",
  "title": "",
  "body": "  Determine whether the lines are parallel.    In order to determine whether these lines are parallel, we need to find the slope of each line. We do this by placing each line into slope-intercept form .  For the first line, This tells us the slope of the line is .  For the second line, This tells us the slope of the line is also . Therefore the lines and are parallel by .   "
},
{
  "id": "subsec-parallel-6",
  "level": "2",
  "url": "sec-perp_parallel.html#subsec-parallel-6",
  "type": "Example",
  "number": "3.5.5",
  "title": "",
  "body": "  Find the equation of the line parallel to that passes through the point . Write your answer in slope-intercept form .    First, find the slope of the line by placing the equation into . In this form, we see the slope of the line is .  By , the slope of a line parallel to is . Now we use point-slope form to write down a line with slope through the point : Finally, convert to slope-intercept form     "
},
{
  "id": "def-perpendicular",
  "level": "2",
  "url": "sec-perp_parallel.html#def-perpendicular",
  "type": "Definition",
  "number": "3.5.6",
  "title": "Perpendicular Lines.",
  "body": " Perpendicular Lines   Two lines are perpendicular   Line  Perpendicular  if they intersect at a right angle.   "
},
{
  "id": "fig-perpendicular_lines",
  "level": "2",
  "url": "sec-perp_parallel.html#fig-perpendicular_lines",
  "type": "Figure",
  "number": "3.5.7",
  "title": "",
  "body": " Perpendicular lines.   Two lines that cross at a right angle.   The picture shows two straight lines on a coordinate grid from -5 to 5 on both axes. One line rises from left to right with slope 1 and passes through and . The other line falls from left to right with slope and passes through and . The lines intersect at the point , where a small right-angle symbol marks that they meet at a right angle.               "
},
{
  "id": "thm-perpendicular",
  "level": "2",
  "url": "sec-perp_parallel.html#thm-perpendicular",
  "type": "Theorem",
  "number": "3.5.8",
  "title": "",
  "body": "  Two lines are perpendicular if and only if the product of their slopes is .   "
},
{
  "id": "subsec-perpendicular-5",
  "level": "2",
  "url": "sec-perp_parallel.html#subsec-perpendicular-5",
  "type": "Example",
  "number": "3.5.9",
  "title": "",
  "body": "  Determine whether the lines are perpendicular.    First we place the lines in slope-intercept form to find the slopes. The first equation becomes In this form, we can read off the slope of the line as   The second equation becomes In this form, we can read off the slope of the line as .  Finally, to check whether these lines are parallel, we compute the product of these slopes. Since we conclude that these lines are perpendicular by .   "
},
{
  "id": "subsec-perpendicular-6",
  "level": "2",
  "url": "sec-perp_parallel.html#subsec-perpendicular-6",
  "type": "Example",
  "number": "3.5.10",
  "title": "",
  "body": "  Find the equation of a line perpendicular to that passes through the point . Write your answer in slope-intercept form .    First, place the line in slope-intercept form  We can read off the slope as from this equation.  To find the slope, , of a perpendicular line, tells us we must solve the equation for :   Using point-slope form , the equation of the line perpendicular to that passes through the point is Finally, we convert to slope-intercept form     "
},
{
  "id": "exercises-perp_parallel-1",
  "level": "2",
  "url": "sec-perp_parallel.html#exercises-perp_parallel-1",
  "type": "Exercise",
  "number": "3.5.3.1",
  "title": "",
  "body": "  Determine whether the given lines are parallel, perpendicular, or neither.     and .     and .     and .   "
},
{
  "id": "exercises-perp_parallel-2",
  "level": "2",
  "url": "sec-perp_parallel.html#exercises-perp_parallel-2",
  "type": "Exercise",
  "number": "3.5.3.2",
  "title": "",
  "body": "  Find the equation of the line parallel to that passes through the point .   "
},
{
  "id": "exercises-perp_parallel-3",
  "level": "2",
  "url": "sec-perp_parallel.html#exercises-perp_parallel-3",
  "type": "Exercise",
  "number": "3.5.3.3",
  "title": "",
  "body": "  Find the equation of the line perpendicular to that passes through the point .   "
},
{
  "id": "sec-linear_ineq",
  "level": "1",
  "url": "sec-linear_ineq.html",
  "type": "Section",
  "number": "3.6",
  "title": "Linear and Absolute Value Inequalities",
  "body": " Linear and Absolute Value Inequalities   We have focused primarily on functions of the form or, more generally, on linear equations of the form . In this section, we consider linear inequalities in two variables.    Linear Inequalities   Linear Inequality   A linear inequality   Inequality  Linear  in the variables and is an expression that can be placed in one of the following forms  ,  ,  , or  .       Solution to an Inequality   A solution   Inequality  Linear  Solution  to an inequality in the variables and is an ordered pair that make the inequality true when  the first coordinate, , is substituted into the inequality for , and  the second coordinate, , is substituted into the inequality for .       Graph of an Inequality   The graph   Inequality  Linear  Graph  of an inequality in the variables and consists of all the points in the plane that are solutions to the inequality.      Graph the linear inequality     First, we rewrite the inequality In this form, we can see the graph of consists of all the points that are below the line .  We use a dashed line to indicate the points on the line are not a solution to the inequality and shade the portion of the plane beneath the line to indicate those points are solutions to the inequality.   The graph of the linear inequality .   A dashed line with the region below it shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The boundary is the dashed line , which passes through and and crosses the -axis at .  The region below the line is shaded, and the line is dashed because points on it are not solutions.                   Graph the linear inequality     First, we rewrite the inequality In this form, we can see the graph of consists of all the points that are on or below the line .  We use a solid line to indicate the points on the line are a solution to the linear inequality and shade the portion of the plane beneath the line to indicate that those points are also solutions.   The graph of the linear inequality .   A solid line with the region below it shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The boundary is the solid line , which passes through and and crosses the -axis at .  The region below the line is shaded, and the line is solid because points on it are solutions.                   Graph the linear inequality     First, we rewrite the inequality In this form, we can see the graph of consists of all the points that are above the line .  We use a dashed line to indicate the points on the line are not solutions to the inequality and shade the portion of the plane above the line to indicate that those points are solutions.   The graph of the linear inequality .   A dashed line with the region above it shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The boundary is the dashed line , which passes through and and crosses the -axis at .  The region above the line is shaded, and the line is dashed because points on it are not solutions.                   Graph the linear inequality     First, we rewrite the inequality In this form, we can see the graph of consists of all the points that are on or above the line .  We use a solid line to indicate the points on the line are solutions to the linear inequality and shade the portion of the plane above the line to indicate that those points are also solutions.   The graph of the linear inequality .   A solid line with the region above it shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The boundary is the solid line , which passes through and and crosses the -axis at .  The region above the line is shaded, and the line is solid because points on it are solutions.                   Absolute Value and Inequality   Linear Absolute Value Inequality   A linear absolute value inequality   Inequality  Linear  Absolute Value  in the variables and is an expression that can be placed in one of the following forms   ,   ,   , or   .      Let be any positive real number. Recall from that measures the distance between and the origin on the number line. By looking at the number line, we can see the distance between and the origin is the same as the distance from to the origin.   The distance between and the origin, and between and the origin.   A number line with a number and its opposite marked at equal distances on either side of 0.   A horizontal number line has arrows at both ends and tick marks at , , and .  The segment from to is drawn in blue.  A brace above the segment from to and a second brace above the segment from to are each labeled , which shows that both and are units from the origin.           -d  0  d    |d|  |d|       We can confirm this algebraically using : Hence for any positive number , there are precisely two numbers that are units away from the origin: and . All other numbers are either more than units away from the origin or less than units away from the origin.  Now consider an equation of the form . The observation above tells us the solutions to this equation are the points in the plane such that the number is exactly  units away from the origin. As the only two numbers that are units away from the origin are and , either In standard form, we can recognize these as two parallel lines Geometrically, this tells us the points between these lines make the number  less than , while the points outside these lines make the number  more than . This provides a pleasing geometric description of the solutions to the four types of linear absolute value inequalities:   The solutions to are the points that are between the lines and ,    The solutions to are the points that are either on or between the lines and ,    The solutions to are the points that are outside the lines and .    The solutions to are the points that are either on or outside the lines and .       Graph the linear absolute value inequality .    The solutions to the inequality are the points between the lines Since is the lower line and is the upper line, we can regard these as solutions to both of the linear inequalities We can condense these as the compound inequality This means the graph is the overlap between and .   The graph of the linear absolute value inequality .   Two parallel dashed lines with the region between them shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The two boundary lines are dashed and parallel, namely through and , and through and .  The region between the two lines is shaded, and the lines are dashed because points on them are not solutions.                    Graph the linear absolute value inequality .    The solutions to the inequality are the points that are either on or between the lines Since is the lower line and is the upper line, we can regard these as the points that are solutions to both of the linear inequalities We can condense these into the compound inequality This means the graph is the overlap between and .   The graph of the linear absolute value inequality .   Two parallel solid lines with the region between them shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The two boundary lines are solid and parallel, namely through and , and through and .  The region between the two lines is shaded, and the lines are solid because points on them are solutions.                    Graph the linear absolute value inequality .    The solutions to the inequality are the points that are outside the lines Since is the lower line and is the upper line, we can regard these as solutions to either  This means the graph is the combination of the graphs for the linear inequalities    The graph of the linear absolute value inequality .   Two parallel dashed lines with the regions above the upper line and below the lower line shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The two boundary lines are dashed and parallel, namely through and , and through and .  The region above the upper line and the region below the lower line are shaded, and the region between the lines is not shaded.  The lines are dashed because points on them are not solutions.                     Graph the linear absolute value inequality .    The solutions to the inequality are the points that are either on or outside the lines Since is the lower line and is the upper line, we can regard these as solutions to either  This means the graph is the combination of the graphs for the linear inequalities    The graph of the linear absolute value inequality .   Two parallel solid lines with the regions above the upper line and below the lower line shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The two boundary lines are solid and parallel, namely through and , and through and .  The region above the upper line and the region below the lower line are shaded, and the region between the lines is not shaded.  The lines are solid because points on them are solutions.                       Sketch graph of the linear inequality .      Sketch graph of the linear inequality .      Match the following equations with their graphs.                         A dashed horizontal line with the region above it shaded.   A coordinate grid from -5 to 5 on both axes shows a dashed horizontal boundary line at .  The region above the line is shaded, and the region below the line is not shaded.               A dashed line sloping downward with the region to its upper right shaded.   A coordinate grid from -5 to 5 on both axes shows a dashed boundary line through and , which crosses the -axis at and has slope .  The region on the side of the line containing the origin is not shaded, and the region on the opposite side, above and to the right of the line, is shaded.               A solid line sloping downward with the region above it shaded.   A coordinate grid from -5 to 5 on both axes shows a solid boundary line through and , which crosses the -axis at and has slope .  The region above and to the right of the line is shaded, and the region below and to the left of the line is not shaded.                 A solid vertical line with the region to its left shaded.   A coordinate grid from -5 to 5 on both axes shows a solid vertical boundary line at .  The region to the left of the line is shaded, and the region to the right of the line is not shaded.               A solid line sloping upward with the region to its lower right shaded.   A coordinate grid from -5 to 5 on both axes shows a solid boundary line through and , which crosses the -axis at and has slope .  The region below and to the right of the line is shaded, and the region above and to the left of the line is not shaded.               A dashed line sloping upward with the region above it shaded.   A coordinate grid from -5 to 5 on both axes shows a dashed boundary line through and , which crosses the -axis at and has slope .  The region above and to the left of the line is shaded, and the region below and to the right of the line is not shaded.                    Graph the linear absolute value inequality       Graph the linear absolute value inequality .     "
},
{
  "id": "def-linear_inequality",
  "level": "2",
  "url": "sec-linear_ineq.html#def-linear_inequality",
  "type": "Definition",
  "number": "3.6.1",
  "title": "Linear Inequality.",
  "body": " Linear Inequality   A linear inequality   Inequality  Linear  in the variables and is an expression that can be placed in one of the following forms  ,  ,  , or  .     "
},
{
  "id": "def-solution_inequality",
  "level": "2",
  "url": "sec-linear_ineq.html#def-solution_inequality",
  "type": "Definition",
  "number": "3.6.2",
  "title": "Solution to an Inequality.",
  "body": " Solution to an Inequality   A solution   Inequality  Linear  Solution  to an inequality in the variables and is an ordered pair that make the inequality true when  the first coordinate, , is substituted into the inequality for , and  the second coordinate, , is substituted into the inequality for .     "
},
{
  "id": "def-graph_inequality",
  "level": "2",
  "url": "sec-linear_ineq.html#def-graph_inequality",
  "type": "Definition",
  "number": "3.6.3",
  "title": "Graph of an Inequality.",
  "body": " Graph of an Inequality   The graph   Inequality  Linear  Graph  of an inequality in the variables and consists of all the points in the plane that are solutions to the inequality.   "
},
{
  "id": "subsec-linear_inequalities-5",
  "level": "2",
  "url": "sec-linear_ineq.html#subsec-linear_inequalities-5",
  "type": "Example",
  "number": "3.6.4",
  "title": "",
  "body": "  Graph the linear inequality     First, we rewrite the inequality In this form, we can see the graph of consists of all the points that are below the line .  We use a dashed line to indicate the points on the line are not a solution to the inequality and shade the portion of the plane beneath the line to indicate those points are solutions to the inequality.   The graph of the linear inequality .   A dashed line with the region below it shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The boundary is the dashed line , which passes through and and crosses the -axis at .  The region below the line is shaded, and the line is dashed because points on it are not solutions.                "
},
{
  "id": "subsec-linear_inequalities-6",
  "level": "2",
  "url": "sec-linear_ineq.html#subsec-linear_inequalities-6",
  "type": "Example",
  "number": "3.6.6",
  "title": "",
  "body": "  Graph the linear inequality     First, we rewrite the inequality In this form, we can see the graph of consists of all the points that are on or below the line .  We use a solid line to indicate the points on the line are a solution to the linear inequality and shade the portion of the plane beneath the line to indicate that those points are also solutions.   The graph of the linear inequality .   A solid line with the region below it shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The boundary is the solid line , which passes through and and crosses the -axis at .  The region below the line is shaded, and the line is solid because points on it are solutions.                "
},
{
  "id": "subsec-linear_inequalities-7",
  "level": "2",
  "url": "sec-linear_ineq.html#subsec-linear_inequalities-7",
  "type": "Example",
  "number": "3.6.8",
  "title": "",
  "body": "  Graph the linear inequality     First, we rewrite the inequality In this form, we can see the graph of consists of all the points that are above the line .  We use a dashed line to indicate the points on the line are not solutions to the inequality and shade the portion of the plane above the line to indicate that those points are solutions.   The graph of the linear inequality .   A dashed line with the region above it shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The boundary is the dashed line , which passes through and and crosses the -axis at .  The region above the line is shaded, and the line is dashed because points on it are not solutions.                "
},
{
  "id": "subsec-linear_inequalities-8",
  "level": "2",
  "url": "sec-linear_ineq.html#subsec-linear_inequalities-8",
  "type": "Example",
  "number": "3.6.10",
  "title": "",
  "body": "  Graph the linear inequality     First, we rewrite the inequality In this form, we can see the graph of consists of all the points that are on or above the line .  We use a solid line to indicate the points on the line are solutions to the linear inequality and shade the portion of the plane above the line to indicate that those points are also solutions.   The graph of the linear inequality .   A solid line with the region above it shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The boundary is the solid line , which passes through and and crosses the -axis at .  The region above the line is shaded, and the line is solid because points on it are solutions.                "
},
{
  "id": "def-linear_absolute_value_inequality",
  "level": "2",
  "url": "sec-linear_ineq.html#def-linear_absolute_value_inequality",
  "type": "Definition",
  "number": "3.6.12",
  "title": "Linear Absolute Value Inequality.",
  "body": " Linear Absolute Value Inequality   A linear absolute value inequality   Inequality  Linear  Absolute Value  in the variables and is an expression that can be placed in one of the following forms   ,   ,   , or   .     "
},
{
  "id": "fig-abs_val_two_sol",
  "level": "2",
  "url": "sec-linear_ineq.html#fig-abs_val_two_sol",
  "type": "Figure",
  "number": "3.6.13",
  "title": "",
  "body": " The distance between and the origin, and between and the origin.   A number line with a number and its opposite marked at equal distances on either side of 0.   A horizontal number line has arrows at both ends and tick marks at , , and .  The segment from to is drawn in blue.  A brace above the segment from to and a second brace above the segment from to are each labeled , which shows that both and are units from the origin.           -d  0  d    |d|  |d|      "
},
{
  "id": "subsec-absolute_value_and_inequality-7",
  "level": "2",
  "url": "sec-linear_ineq.html#subsec-absolute_value_and_inequality-7",
  "type": "Example",
  "number": "3.6.14",
  "title": "",
  "body": "  Graph the linear absolute value inequality .    The solutions to the inequality are the points between the lines Since is the lower line and is the upper line, we can regard these as solutions to both of the linear inequalities We can condense these as the compound inequality This means the graph is the overlap between and .   The graph of the linear absolute value inequality .   Two parallel dashed lines with the region between them shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The two boundary lines are dashed and parallel, namely through and , and through and .  The region between the two lines is shaded, and the lines are dashed because points on them are not solutions.                 "
},
{
  "id": "subsec-absolute_value_and_inequality-8",
  "level": "2",
  "url": "sec-linear_ineq.html#subsec-absolute_value_and_inequality-8",
  "type": "Example",
  "number": "3.6.16",
  "title": "",
  "body": "  Graph the linear absolute value inequality .    The solutions to the inequality are the points that are either on or between the lines Since is the lower line and is the upper line, we can regard these as the points that are solutions to both of the linear inequalities We can condense these into the compound inequality This means the graph is the overlap between and .   The graph of the linear absolute value inequality .   Two parallel solid lines with the region between them shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The two boundary lines are solid and parallel, namely through and , and through and .  The region between the two lines is shaded, and the lines are solid because points on them are solutions.                 "
},
{
  "id": "subsec-absolute_value_and_inequality-9",
  "level": "2",
  "url": "sec-linear_ineq.html#subsec-absolute_value_and_inequality-9",
  "type": "Example",
  "number": "3.6.18",
  "title": "",
  "body": "  Graph the linear absolute value inequality .    The solutions to the inequality are the points that are outside the lines Since is the lower line and is the upper line, we can regard these as solutions to either  This means the graph is the combination of the graphs for the linear inequalities    The graph of the linear absolute value inequality .   Two parallel dashed lines with the regions above the upper line and below the lower line shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The two boundary lines are dashed and parallel, namely through and , and through and .  The region above the upper line and the region below the lower line are shaded, and the region between the lines is not shaded.  The lines are dashed because points on them are not solutions.                  "
},
{
  "id": "subsec-absolute_value_and_inequality-10",
  "level": "2",
  "url": "sec-linear_ineq.html#subsec-absolute_value_and_inequality-10",
  "type": "Example",
  "number": "3.6.20",
  "title": "",
  "body": "  Graph the linear absolute value inequality .    The solutions to the inequality are the points that are either on or outside the lines Since is the lower line and is the upper line, we can regard these as solutions to either  This means the graph is the combination of the graphs for the linear inequalities    The graph of the linear absolute value inequality .   Two parallel solid lines with the regions above the upper line and below the lower line shaded.   The graph of is drawn on a coordinate grid from -5 to 5 on both axes.  The two boundary lines are solid and parallel, namely through and , and through and .  The region above the upper line and the region below the lower line are shaded, and the region between the lines is not shaded.  The lines are solid because points on them are solutions.                  "
},
{
  "id": "exercises-linear_ineq-1",
  "level": "2",
  "url": "sec-linear_ineq.html#exercises-linear_ineq-1",
  "type": "Exercise",
  "number": "3.6.3.1",
  "title": "",
  "body": "  Sketch graph of the linear inequality .   "
},
{
  "id": "exercises-linear_ineq-2",
  "level": "2",
  "url": "sec-linear_ineq.html#exercises-linear_ineq-2",
  "type": "Exercise",
  "number": "3.6.3.2",
  "title": "",
  "body": "  Sketch graph of the linear inequality .   "
},
{
  "id": "exercises-linear_ineq-3",
  "level": "2",
  "url": "sec-linear_ineq.html#exercises-linear_ineq-3",
  "type": "Exercise",
  "number": "3.6.3.3",
  "title": "",
  "body": "  Match the following equations with their graphs.                         A dashed horizontal line with the region above it shaded.   A coordinate grid from -5 to 5 on both axes shows a dashed horizontal boundary line at .  The region above the line is shaded, and the region below the line is not shaded.               A dashed line sloping downward with the region to its upper right shaded.   A coordinate grid from -5 to 5 on both axes shows a dashed boundary line through and , which crosses the -axis at and has slope .  The region on the side of the line containing the origin is not shaded, and the region on the opposite side, above and to the right of the line, is shaded.               A solid line sloping downward with the region above it shaded.   A coordinate grid from -5 to 5 on both axes shows a solid boundary line through and , which crosses the -axis at and has slope .  The region above and to the right of the line is shaded, and the region below and to the left of the line is not shaded.                 A solid vertical line with the region to its left shaded.   A coordinate grid from -5 to 5 on both axes shows a solid vertical boundary line at .  The region to the left of the line is shaded, and the region to the right of the line is not shaded.               A solid line sloping upward with the region to its lower right shaded.   A coordinate grid from -5 to 5 on both axes shows a solid boundary line through and , which crosses the -axis at and has slope .  The region below and to the right of the line is shaded, and the region above and to the left of the line is not shaded.               A dashed line sloping upward with the region above it shaded.   A coordinate grid from -5 to 5 on both axes shows a dashed boundary line through and , which crosses the -axis at and has slope .  The region above and to the left of the line is shaded, and the region below and to the right of the line is not shaded.                 "
},
{
  "id": "exercises-linear_ineq-4",
  "level": "2",
  "url": "sec-linear_ineq.html#exercises-linear_ineq-4",
  "type": "Exercise",
  "number": "3.6.3.4",
  "title": "",
  "body": "  Graph the linear absolute value inequality    "
},
{
  "id": "exercises-linear_ineq-5",
  "level": "2",
  "url": "sec-linear_ineq.html#exercises-linear_ineq-5",
  "type": "Exercise",
  "number": "3.6.3.5",
  "title": "",
  "body": "  Graph the linear absolute value inequality .   "
},
{
  "id": "sec-quadratic_functions",
  "level": "1",
  "url": "sec-quadratic_functions.html",
  "type": "Section",
  "number": "3.7",
  "title": "Quadratic Functions",
  "body": " Quadratic Functions   In this section, we study polynomial functions of degree 2. These polynomial functions are often called quadratic functions .    Vertex Form   Quadratic Function   A function is quadratic   Function  Quadratic  if it has the form where , , and are numbers, and .    Just as with lines, quadratic functions are easier to understand through visualizations. The simplest quadratic function to understand is . We call the graph of a parabola .  Graph  Parabola  The point is called the vertex .  Graph  Parabola  Vertex    As we have already seen in , the graph of this function is symmetric about the -axis, which is the vertical line through the vertex. While general quadratics are slightly more complicated, we can use the properties of to graph the class of quadratics in the following form.   The Vertex Form of a Quadratic   A quadratic function, , is in vertex form   Function  Quadratic  Vertex Form  if there are numbers and such that     Using the methods of , we can graph quadratics in this form by following the steps below.   Graphing Quadratic Functions in Vertex Form   To graph of the quadratic function    Translate the graph of horizontally by units.   If , then the translation is to the right.    If , then the translation is to the left.       Scale the graph of by .   If , then the graph is stretched.    If , then the graph is compressed.       If , reflect the graph of over the -axis.    Translate the graph of vertically by units.   If , then the translation is down.    If , then the translation is up.            Graph the function .    Following , we perform the following operations on the graph of the function .  Translate the graph of to the left by 1 to obtain the graph of .  Stretch the graph of by a factor of 2 to obtain the graph of .  Reflect the graph of across the -axis to obtain the graph of .  Translate the graph of up by 1 to obtain the graph of .    These operations are shown below.   The transformations used to graph .     Translate the graph of to the left by   The parabola y = x^2 drawn dashed together with a solid copy shifted one unit to the left.   The picture shows two parabolas on a coordinate grid from -4 to 4 on both axes. The dashed parabola is the graph of with its vertex at . The solid parabola has the same shape but is shifted one unit to the left, so its vertex is at . The points , , and are marked and labelled, where lies on the solid parabola.        f(x)=x^2  g(x)=(x+1)^2    (0,0)  (-1,0)  (0,1)        Stretch the graph of by a factor of   The parabola y = (x + 1)^2 drawn dashed together with a solid parabola that is narrower.   The picture shows two parabolas on a coordinate grid from -4 to 4 on both axes. The dashed parabola is the graph of with its vertex at , and it passes through . The solid parabola has the same vertex but is narrower, and it passes through . The points , , and are marked and labelled.        g(x)=(x+1)^2  h(x)=2*(x+1)^2    (-1,0)  (0,2)  (0,1)          Reflect the graph of across the -axis   A dashed parabola opening upward and its reflection across the x-axis drawn solid opening downward.   The picture shows two parabolas on a coordinate grid from -4 to 4 on both axes. The dashed parabola is the graph of , which opens upward with its vertex at . The solid parabola is its reflection across the -axis, which opens downward with the same vertex and passes through . The points and are marked and labelled.        h(x)=2*(x+1)^2  k(x)=-2*(x+1)^2    (-1,0)  (0,-2)        Translate the graph of up by   A dashed parabola opening downward and a solid copy shifted up by one unit.   The picture shows two parabolas that open downward on a coordinate grid from -4 to 4 on both axes. The dashed parabola is the graph of with its vertex at , and it passes through . The solid parabola has the same shape but is shifted up by one unit, so its vertex is at , and it passes through . The points , , , and are marked and labelled.        k(x)=-2*(x+1)^2  m(x)=-2*(x+1)^2+1    (-1,1)  (-1,0)  (0,-1)  (0,-2)              The Vertex and Concavity  If we follow the vertex, we can see the first operation moves the point to . Since the point lies on the -axis, the second and third operation do not move the point . The fourth operation moves the point to the point . Since these operations preserve the general shape of the graph, a quadratic function in the form is a parabola with vertex at . Hence the reason for the name vertex form .  Similarly, if we follow the line of symmetry for , then we can see the first operation moves the vertical line to the vertical line . The following three operations do not change the vertical line, so the graph of is symmetric about the vertical line .  Finally, we observe the third operation may change the direction in which the parabola opens.    The graph of a parabola is    concave up   Function  Quadratic  Concave Up  if the parabola opens upwards like .     concave down   Function  Quadratic  Concave Down  if the parabola opens downwards like .       For quadratics in vertex form , we can see that is concave up whenever and concave down whenever .    Completing the Square  Surprisingly, every quadratic function can be placed into vertex form. Paired with the observations above, this tells us the graph of every quadratic function is a parabola. Placing a general quadratic function into vertex form will require the method of completing the square.  Remember that when we multiply two binomials, we must distribute. We can remember how to distribute using the mnemonic FOIL: F irst, O uter, I nner, L ast:   Multiplying binomials using the FOIL method.   The product of two binomials with arrows marking the first, outer, inner, and last products.   The picture shows the equation . Four blue arrows above and below the left side of the equation show which terms are multiplied. The arrow labelled F runs from to , the arrow labelled O runs from to , the arrow labelled I runs from to , and the arrow labelled L runs from to .     If we use this method to multiply a binomial by itself, then we find the useful formula We call a quadratic function of the form a perfect square .  Perfect Square    Given a quadratic equation , we can use the formula to complete the square   Complete the Square  as follows.   Completing the Square   To complete the square with the quadratic function   Factor an from the first two terms to get   Add and subtract inside the parentheses to get   Factor the first three terms inside the parentheses as a perfect square   Distribute the through the sum            The number is the -coordinate of the vertex, and the number is the -coordinate of the vertex.   The Vertex Formula   Let be a quadratic function. The -coordinate of the vertex is and the -coordinate of the vertex is   As an ordered pair, the vertex of the graph of occurs at      Using , the vertex form of the quadratic function is      Find the vertex form of the quadratic function .    The -coordinate of the vertex is and the -coordinate of the vertex is Therefore the vertex form of the quadratic function       Find the vertex of the quadratic function .    The -coordinate of the vertex is and the -coordinate of the vertex is Therefore the vertex form of the quadratic function is       Applications to Circles  In we only encountered circles in standard form. However, circles will not always be presented this way. We study how the can help us to identify the equation of a circle, even if it is not presented in standard form.  Consider the equation We can view and as quadratic functions in the variables and , respectively. The first coordinate of the vertex of is and the second coordinate of the vertex as . This allows us to write   Similarly, the first coordinate for the vertex of is the second coordinate of the vertex of is and so   These two observations allow us to rewrite the original equation Therefore the equation represents the circle of radius centered at the point .     Quadratic Functions   Place each of the quadratic functions below in vertex form. Use graph transformations to sketch a graph of the function. Label the vertex of the parabola.                   Degree 2 Equations in 2 Variables   Graph the following equations.                   "
},
{
  "id": "def-quadratic_function",
  "level": "2",
  "url": "sec-quadratic_functions.html#def-quadratic_function",
  "type": "Definition",
  "number": "3.7.1",
  "title": "Quadratic Function.",
  "body": " Quadratic Function   A function is quadratic   Function  Quadratic  if it has the form where , , and are numbers, and .   "
},
{
  "id": "subsec-vertex_form-3",
  "level": "2",
  "url": "sec-quadratic_functions.html#subsec-vertex_form-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "parabola vertex "
},
{
  "id": "def-vertex_form",
  "level": "2",
  "url": "sec-quadratic_functions.html#def-vertex_form",
  "type": "Definition",
  "number": "3.7.2",
  "title": "The Vertex Form of a Quadratic.",
  "body": " The Vertex Form of a Quadratic   A quadratic function, , is in vertex form   Function  Quadratic  Vertex Form  if there are numbers and such that    "
},
{
  "id": "algo-graphing_quadratics",
  "level": "2",
  "url": "sec-quadratic_functions.html#algo-graphing_quadratics",
  "type": "Algorithm",
  "number": "3.7.3",
  "title": "Graphing Quadratic Functions in Vertex Form.",
  "body": " Graphing Quadratic Functions in Vertex Form   To graph of the quadratic function    Translate the graph of horizontally by units.   If , then the translation is to the right.    If , then the translation is to the left.       Scale the graph of by .   If , then the graph is stretched.    If , then the graph is compressed.       If , reflect the graph of over the -axis.    Translate the graph of vertically by units.   If , then the translation is down.    If , then the translation is up.         "
},
{
  "id": "subsec-vertex_form-8",
  "level": "2",
  "url": "sec-quadratic_functions.html#subsec-vertex_form-8",
  "type": "Example",
  "number": "3.7.4",
  "title": "",
  "body": "  Graph the function .    Following , we perform the following operations on the graph of the function .  Translate the graph of to the left by 1 to obtain the graph of .  Stretch the graph of by a factor of 2 to obtain the graph of .  Reflect the graph of across the -axis to obtain the graph of .  Translate the graph of up by 1 to obtain the graph of .    These operations are shown below.   The transformations used to graph .     Translate the graph of to the left by   The parabola y = x^2 drawn dashed together with a solid copy shifted one unit to the left.   The picture shows two parabolas on a coordinate grid from -4 to 4 on both axes. The dashed parabola is the graph of with its vertex at . The solid parabola has the same shape but is shifted one unit to the left, so its vertex is at . The points , , and are marked and labelled, where lies on the solid parabola.        f(x)=x^2  g(x)=(x+1)^2    (0,0)  (-1,0)  (0,1)        Stretch the graph of by a factor of   The parabola y = (x + 1)^2 drawn dashed together with a solid parabola that is narrower.   The picture shows two parabolas on a coordinate grid from -4 to 4 on both axes. The dashed parabola is the graph of with its vertex at , and it passes through . The solid parabola has the same vertex but is narrower, and it passes through . The points , , and are marked and labelled.        g(x)=(x+1)^2  h(x)=2*(x+1)^2    (-1,0)  (0,2)  (0,1)          Reflect the graph of across the -axis   A dashed parabola opening upward and its reflection across the x-axis drawn solid opening downward.   The picture shows two parabolas on a coordinate grid from -4 to 4 on both axes. The dashed parabola is the graph of , which opens upward with its vertex at . The solid parabola is its reflection across the -axis, which opens downward with the same vertex and passes through . The points and are marked and labelled.        h(x)=2*(x+1)^2  k(x)=-2*(x+1)^2    (-1,0)  (0,-2)        Translate the graph of up by   A dashed parabola opening downward and a solid copy shifted up by one unit.   The picture shows two parabolas that open downward on a coordinate grid from -4 to 4 on both axes. The dashed parabola is the graph of with its vertex at , and it passes through . The solid parabola has the same shape but is shifted up by one unit, so its vertex is at , and it passes through . The points , , , and are marked and labelled.        k(x)=-2*(x+1)^2  m(x)=-2*(x+1)^2+1    (-1,1)  (-1,0)  (0,-1)  (0,-2)           "
},
{
  "id": "def-concavity",
  "level": "2",
  "url": "sec-quadratic_functions.html#def-concavity",
  "type": "Definition",
  "number": "3.7.6",
  "title": "",
  "body": "  The graph of a parabola is    concave up   Function  Quadratic  Concave Up  if the parabola opens upwards like .     concave down   Function  Quadratic  Concave Down  if the parabola opens downwards like .      "
},
{
  "id": "fig-FOIL",
  "level": "2",
  "url": "sec-quadratic_functions.html#fig-FOIL",
  "type": "Figure",
  "number": "3.7.7",
  "title": "",
  "body": " Multiplying binomials using the FOIL method.   The product of two binomials with arrows marking the first, outer, inner, and last products.   The picture shows the equation . Four blue arrows above and below the left side of the equation show which terms are multiplied. The arrow labelled F runs from to , the arrow labelled O runs from to , the arrow labelled I runs from to , and the arrow labelled L runs from to .    "
},
{
  "id": "subsec-completing_the_square-5",
  "level": "2",
  "url": "sec-quadratic_functions.html#subsec-completing_the_square-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "perfect square "
},
{
  "id": "subsec-completing_the_square-6",
  "level": "2",
  "url": "sec-quadratic_functions.html#subsec-completing_the_square-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "complete the square "
},
{
  "id": "alg-completing_the_square",
  "level": "2",
  "url": "sec-quadratic_functions.html#alg-completing_the_square",
  "type": "Algorithm",
  "number": "3.7.8",
  "title": "Completing the Square.",
  "body": " Completing the Square   To complete the square with the quadratic function   Factor an from the first two terms to get   Add and subtract inside the parentheses to get   Factor the first three terms inside the parentheses as a perfect square   Distribute the through the sum      "
},
{
  "id": "vertex_formula",
  "level": "2",
  "url": "sec-quadratic_functions.html#vertex_formula",
  "type": "Formula",
  "number": "3.7.9",
  "title": "The Vertex Formula.",
  "body": " The Vertex Formula   Let be a quadratic function. The -coordinate of the vertex is and the -coordinate of the vertex is   As an ordered pair, the vertex of the graph of occurs at    "
},
{
  "id": "subsec-completing_the_square-10",
  "level": "2",
  "url": "sec-quadratic_functions.html#subsec-completing_the_square-10",
  "type": "Remark",
  "number": "3.7.10",
  "title": "",
  "body": " Using , the vertex form of the quadratic function is   "
},
{
  "id": "subsec-completing_the_square-11",
  "level": "2",
  "url": "sec-quadratic_functions.html#subsec-completing_the_square-11",
  "type": "Example",
  "number": "3.7.11",
  "title": "",
  "body": "  Find the vertex form of the quadratic function .    The -coordinate of the vertex is and the -coordinate of the vertex is Therefore the vertex form of the quadratic function    "
},
{
  "id": "subsec-completing_the_square-12",
  "level": "2",
  "url": "sec-quadratic_functions.html#subsec-completing_the_square-12",
  "type": "Example",
  "number": "3.7.12",
  "title": "",
  "body": "  Find the vertex of the quadratic function .    The -coordinate of the vertex is and the -coordinate of the vertex is Therefore the vertex form of the quadratic function is    "
},
{
  "id": "exercises-quadratic_functions-1-3",
  "level": "2",
  "url": "sec-quadratic_functions.html#exercises-quadratic_functions-1-3",
  "type": "Exercise",
  "number": "3.7.5.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-quadratic_functions-1-4",
  "level": "2",
  "url": "sec-quadratic_functions.html#exercises-quadratic_functions-1-4",
  "type": "Exercise",
  "number": "3.7.5.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-quadratic_functions-2-3",
  "level": "2",
  "url": "sec-quadratic_functions.html#exercises-quadratic_functions-2-3",
  "type": "Exercise",
  "number": "3.7.5.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-quadratic_functions-2-4",
  "level": "2",
  "url": "sec-quadratic_functions.html#exercises-quadratic_functions-2-4",
  "type": "Exercise",
  "number": "3.7.5.4",
  "title": "",
  "body": "      "
},
{
  "id": "sec-roots_quadratics",
  "level": "1",
  "url": "sec-roots_quadratics.html",
  "type": "Section",
  "number": "3.8",
  "title": "Roots of Quadratic Functions",
  "body": " Roots of Quadratic Functions   In order to accurately graph a quadratic function , it is necessary to identify the -intercepts for the function. A point in the Cartesian plane is an for this function if This reduces the geometric problem of finding the -intercepts of a quadratic to the algebraic problem finding solutions to equations.    The Quadratic Formula    An equation of the form is called a quadratic equation   Equation  Quadratic      To find the solutions to the quadratic equation , we use to write and solve this equation for    It is important to note that are real numbers only when is a non-negative number. The number is an important invariant of a quadratic function.   The Discriminant   The discriminant   Function  Quadratic  Discriminant  of the quadratic function is the number     The discriminant provides both algebraic and geometric information about quadratic functions. On the algebraic side, the discriminant tells us how many solutions there are to the quadratic equation .   The Quadratic Formula   The quadratic equation has either two, one, or zero real solutions, depending on , .   If , then the two solutions are    If , then the only solution is   If , then there are no real solutions.      If we pair with , then we have an algorithmic way to factor any quadratic function.    The quadratic function factors as where is the .                                Factor the quadratic .    The discriminant is so the roots are By , the factorization is We can check our answer by using FOIL to see       The Discriminant and -Intercepts  On the geometric side, the discriminant tells us how many -intercepts the graph of has.   The -intercepts of a Quadratic Function   The quadratic function has either two, one, or zero -intercepts, depending on the , .   If , then there are two -intercepts,    If , then there is one -intercept Note this is the vertex.  If , then there are no -intercepts.        Find the -intercepts of the function .    Since the discriminant is this function does not have any -intercepts.      Find the -intercepts of the function .    The discriminant of this quadratic is The solutions to the equation are given by the formula This tells us that one intercept occurs when and the other occurs when Therefore the -intercepts are       Graphing Quadratics  We can simplify the process of graphing a quadratic function by using the tools we have developed in this section.   Graphing a Quadratic Function      Use the to find the vertex, , of the parabola. Plot the vertex in the plane.    Factor or use the to find the -intercept(s). If there are -intercepts, plot them in the plane.    Plot the -intercept, , in the plane.    Draw a parabola through the points in Steps (1) through (3).  The parabola will open upwards if .  The parabola will open downwards if .            Sketch a graph of each of the quadratic functions below. Label the -intercept, the vertex, and any -intercepts.                                              "
},
{
  "id": "subsec-the_quadratic_formula-2",
  "level": "2",
  "url": "sec-roots_quadratics.html#subsec-the_quadratic_formula-2",
  "type": "Definition",
  "number": "3.8.1",
  "title": "",
  "body": "  An equation of the form is called a quadratic equation   Equation  Quadratic     "
},
{
  "id": "def-discriminant",
  "level": "2",
  "url": "sec-roots_quadratics.html#def-discriminant",
  "type": "Definition",
  "number": "3.8.2",
  "title": "The Discriminant.",
  "body": " The Discriminant   The discriminant   Function  Quadratic  Discriminant  of the quadratic function is the number    "
},
{
  "id": "quadratic_formula",
  "level": "2",
  "url": "sec-roots_quadratics.html#quadratic_formula",
  "type": "Formula",
  "number": "3.8.3",
  "title": "The Quadratic Formula.",
  "body": " The Quadratic Formula   The quadratic equation has either two, one, or zero real solutions, depending on , .   If , then the two solutions are    If , then the only solution is   If , then there are no real solutions.     "
},
{
  "id": "thm-quadratic_factorization",
  "level": "2",
  "url": "sec-roots_quadratics.html#thm-quadratic_factorization",
  "type": "Theorem",
  "number": "3.8.4",
  "title": "",
  "body": "  The quadratic function factors as where is the .   "
},
{
  "id": "subsec-the_quadratic_formula-10",
  "level": "2",
  "url": "sec-roots_quadratics.html#subsec-the_quadratic_formula-10",
  "type": "Example",
  "number": "3.8.5",
  "title": "",
  "body": "  Factor the quadratic .    The discriminant is so the roots are By , the factorization is We can check our answer by using FOIL to see    "
},
{
  "id": "subsec-the_discriminant_and_x_intercepts-3",
  "level": "2",
  "url": "sec-roots_quadratics.html#subsec-the_discriminant_and_x_intercepts-3",
  "type": "Theorem",
  "number": "3.8.6",
  "title": "The <span class=\"process-math\">\\(x\\)<\/span>-intercepts of a Quadratic Function.",
  "body": " The -intercepts of a Quadratic Function   The quadratic function has either two, one, or zero -intercepts, depending on the , .   If , then there are two -intercepts,    If , then there is one -intercept Note this is the vertex.  If , then there are no -intercepts.     "
},
{
  "id": "subsec-the_discriminant_and_x_intercepts-4",
  "level": "2",
  "url": "sec-roots_quadratics.html#subsec-the_discriminant_and_x_intercepts-4",
  "type": "Example",
  "number": "3.8.7",
  "title": "",
  "body": "  Find the -intercepts of the function .    Since the discriminant is this function does not have any -intercepts.   "
},
{
  "id": "subsec-the_discriminant_and_x_intercepts-5",
  "level": "2",
  "url": "sec-roots_quadratics.html#subsec-the_discriminant_and_x_intercepts-5",
  "type": "Example",
  "number": "3.8.8",
  "title": "",
  "body": "  Find the -intercepts of the function .    The discriminant of this quadratic is The solutions to the equation are given by the formula This tells us that one intercept occurs when and the other occurs when Therefore the -intercepts are    "
},
{
  "id": "subsec-graphing_quadratics-3",
  "level": "2",
  "url": "sec-roots_quadratics.html#subsec-graphing_quadratics-3",
  "type": "Algorithm",
  "number": "3.8.9",
  "title": "Graphing a Quadratic Function.",
  "body": " Graphing a Quadratic Function      Use the to find the vertex, , of the parabola. Plot the vertex in the plane.    Factor or use the to find the -intercept(s). If there are -intercepts, plot them in the plane.    Plot the -intercept, , in the plane.    Draw a parabola through the points in Steps (1) through (3).  The parabola will open upwards if .  The parabola will open downwards if .        "
},
{
  "id": "exercises-roots_quadratics-2",
  "level": "2",
  "url": "sec-roots_quadratics.html#exercises-roots_quadratics-2",
  "type": "Exercise",
  "number": "3.8.4.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-roots_quadratics-3",
  "level": "2",
  "url": "sec-roots_quadratics.html#exercises-roots_quadratics-3",
  "type": "Exercise",
  "number": "3.8.4.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-roots_quadratics-4",
  "level": "2",
  "url": "sec-roots_quadratics.html#exercises-roots_quadratics-4",
  "type": "Exercise",
  "number": "3.8.4.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-roots_quadratics-5",
  "level": "2",
  "url": "sec-roots_quadratics.html#exercises-roots_quadratics-5",
  "type": "Exercise",
  "number": "3.8.4.4",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-roots_quadratics-6",
  "level": "2",
  "url": "sec-roots_quadratics.html#exercises-roots_quadratics-6",
  "type": "Exercise",
  "number": "3.8.4.5",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-roots_quadratics-7",
  "level": "2",
  "url": "sec-roots_quadratics.html#exercises-roots_quadratics-7",
  "type": "Exercise",
  "number": "3.8.4.6",
  "title": "",
  "body": "      "
},
{
  "id": "sec-inequalities",
  "level": "1",
  "url": "sec-inequalities.html",
  "type": "Section",
  "number": "3.9",
  "title": "Polynomial Inequalities",
  "body": " Polynomial Inequalities      Similar to , we now turn to polynomial inequalities ,  Inequality  Polynomial  which are relations of the form    ,     ,     , or        where is a polynomial function.    Solutions to Inequalities  First we start with what it means to be a solution to an inequality.   Solution to a Polynomial Inequality   A solution   Inequality  Solution  to an inequality in the variable is a number that makes the expression true when is substituted for .    We can interpret this definition graphically as saying   The solutions to are the -values where the graph of is below the -axis    The solutions to are the -values where the graph of is on or below the -axis    The solutions to are the -values where the graph of is above the -axis    The solutions to are the -values where the graph of is on or above the -axis   This tells us precisely how to solve a polynomial inequality using the roots.    Solving Polynomial Inequalities Algebraically  The first method is purely algebraic. It is useful when you are unable to sketch the graph of the polynomial.   Solving Polynomial Inequalities Algebraically   To find the solutions to a polynomial inequality involving the polynomial    Find the distinct real roots of and write them in order from smallest to largest     Find numbers such that     Evaluate at each .   If the inequality is satisfied for , then the inequality holds on the interval . Otherwise, the inequality does not hold on the interval .    If the inequality is satisfied for where , then the inequality holds on the interval . Otherwise, the inequality does not hold on the interval .    If the inequality is satisfied for , then the inequality holds on the interval . Otherwise, the inequality does not hold on the interval .       Write down each interval where the inequality holds. Include the endpoints if the inequality is not strict   or . Otherwise, exclude the endpoints.         Find all solutions to the inequality     The roots of the polynomial in order are We choose the test points , , , , , and .     When , This tells us the inequality is satisfied on .    When , This tells us the inequality is not satisfied on .    When , This tells us the inequality is satisfied on .    When , This tells us the inequality is not satisfied on .    When , This tells us the inequality is satisfied on .    When , This tells us the inequality is not satisfied on .   Therefore the inequality holds for all in the set       Solving Polynomial Inequalities Graphically  Solving polynomial inequalities graphically is significantly simpler. However, it has the disadvantage that it requires you to be able to sketch the graph of the polynomial function.    Find all the values of that satisfy the inequality     First, we place the inequality into the form  Since is a concave up parabola with roots and , we can see the inequality is satisfied for all from the graph of    The graph of .   An upward-opening parabola with a highlighted segment of the x-axis between its two x-intercepts.   The graph of is a parabola that opens upward on a coordinate grid from -7 to 7 on both axes. It crosses the -axis at and , and its lowest point lies below the -axis at about . Open circles mark the points and on the -axis, and the part of the -axis between them is highlighted in red. This highlighted segment is the part of the axis where the parabola lies below the -axis.     p(x)=x^2+x-6                   Solving Polynomial Inequalities Algebraically   Use to find all values of that satisfy the following inequalities.                   Solving Polynomial Inequalities Graphically   Use the graph of the function below to answer the following questions   The graph of a curve that crosses the x-axis at three labelled points.   The picture shows the graph of a function on a coordinate grid from -5 to 5 on both axes. The curve crosses the -axis at the three labelled points , , and . Entering from the bottom of the grid just to the left of , the curve rises through to a peak at a height of about 4 between and . It then falls through to a low point at a height of about between and . After that it rises, flattening out briefly at , and then climbs steeply to the top edge of the grid.        Find all values of that satisfy .      Find all values of that satisfy .      Find all values of that satisfy .      Find all values of that satisfy .      "
},
{
  "id": "inequalities-intro-1",
  "level": "2",
  "url": "sec-inequalities.html#inequalities-intro-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "polynomial inequalities "
},
{
  "id": "def-solution_poly_inequality",
  "level": "2",
  "url": "sec-inequalities.html#def-solution_poly_inequality",
  "type": "Definition",
  "number": "3.9.1",
  "title": "Solution to a Polynomial Inequality.",
  "body": " Solution to a Polynomial Inequality   A solution   Inequality  Solution  to an inequality in the variable is a number that makes the expression true when is substituted for .   "
},
{
  "id": "alg-poly_ineq",
  "level": "2",
  "url": "sec-inequalities.html#alg-poly_ineq",
  "type": "Algorithm",
  "number": "3.9.2",
  "title": "Solving Polynomial Inequalities Algebraically.",
  "body": " Solving Polynomial Inequalities Algebraically   To find the solutions to a polynomial inequality involving the polynomial    Find the distinct real roots of and write them in order from smallest to largest     Find numbers such that     Evaluate at each .   If the inequality is satisfied for , then the inequality holds on the interval . Otherwise, the inequality does not hold on the interval .    If the inequality is satisfied for where , then the inequality holds on the interval . Otherwise, the inequality does not hold on the interval .    If the inequality is satisfied for , then the inequality holds on the interval . Otherwise, the inequality does not hold on the interval .       Write down each interval where the inequality holds. Include the endpoints if the inequality is not strict   or . Otherwise, exclude the endpoints.      "
},
{
  "id": "subsec-alg_solutions_polynomial_ineq-4",
  "level": "2",
  "url": "sec-inequalities.html#subsec-alg_solutions_polynomial_ineq-4",
  "type": "Example",
  "number": "3.9.3",
  "title": "",
  "body": "  Find all solutions to the inequality     The roots of the polynomial in order are We choose the test points , , , , , and .     When , This tells us the inequality is satisfied on .    When , This tells us the inequality is not satisfied on .    When , This tells us the inequality is satisfied on .    When , This tells us the inequality is not satisfied on .    When , This tells us the inequality is satisfied on .    When , This tells us the inequality is not satisfied on .   Therefore the inequality holds for all in the set    "
},
{
  "id": "subsec-solving_polynomial_ineq_graphically-3",
  "level": "2",
  "url": "sec-inequalities.html#subsec-solving_polynomial_ineq_graphically-3",
  "type": "Example",
  "number": "3.9.4",
  "title": "",
  "body": "  Find all the values of that satisfy the inequality     First, we place the inequality into the form  Since is a concave up parabola with roots and , we can see the inequality is satisfied for all from the graph of    The graph of .   An upward-opening parabola with a highlighted segment of the x-axis between its two x-intercepts.   The graph of is a parabola that opens upward on a coordinate grid from -7 to 7 on both axes. It crosses the -axis at and , and its lowest point lies below the -axis at about . Open circles mark the points and on the -axis, and the part of the -axis between them is highlighted in red. This highlighted segment is the part of the axis where the parabola lies below the -axis.     p(x)=x^2+x-6               "
},
{
  "id": "exercises-inequalities-1-3",
  "level": "2",
  "url": "sec-inequalities.html#exercises-inequalities-1-3",
  "type": "Exercise",
  "number": "3.9.4.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-inequalities-1-4",
  "level": "2",
  "url": "sec-inequalities.html#exercises-inequalities-1-4",
  "type": "Exercise",
  "number": "3.9.4.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-inequalities-2-3",
  "level": "2",
  "url": "sec-inequalities.html#exercises-inequalities-2-3",
  "type": "Exercise",
  "number": "3.9.4.3",
  "title": "",
  "body": "  Find all values of that satisfy .   "
},
{
  "id": "exercises-inequalities-2-4",
  "level": "2",
  "url": "sec-inequalities.html#exercises-inequalities-2-4",
  "type": "Exercise",
  "number": "3.9.4.4",
  "title": "",
  "body": "  Find all values of that satisfy .   "
},
{
  "id": "exercises-inequalities-2-5",
  "level": "2",
  "url": "sec-inequalities.html#exercises-inequalities-2-5",
  "type": "Exercise",
  "number": "3.9.4.5",
  "title": "",
  "body": "  Find all values of that satisfy .   "
},
{
  "id": "exercises-inequalities-2-6",
  "level": "2",
  "url": "sec-inequalities.html#exercises-inequalities-2-6",
  "type": "Exercise",
  "number": "3.9.4.6",
  "title": "",
  "body": "  Find all values of that satisfy .   "
},
{
  "id": "sec-sytems_of_lines",
  "level": "1",
  "url": "sec-sytems_of_lines.html",
  "type": "Section",
  "number": "4.1",
  "title": "Two Dimensions",
  "body": " Two Dimensions   It is common to encounter situations involving multiple polynomials where we would like to find the points that are solutions to all of the polynomials at once. In the most general situation, we do not place any restrictions on the polynomials involved. This leads to a branch of mathematics called algebraic geometry . The simplest case occurs when each of the polynomials involved is linear, and is known as linear algebra . Both topics are well beyond the scope of this course, so we focus on finding solutions in two very special cases.    Systems of Linear Equations in Two Variables  First we begin with a rigorous definition of a linear system.    A system of linear equations in the variables and   Linear System  Two Variables  is a collection of equations   A solution   Linear System  Two Variables  Solution  to the system is a point that is a solution for every equation in the system.    Solutions to system of equations have geometric meaning. Given a system of linear equations in the variables and , each equation represents a line in standard form . A solution to the linear system is a point that lies on each line we call this a point of intersection   Intersection  Lines      Verify that is a solution to the system of two equations in and      We must verify that is a solution for both equations. For the first equation, and for the second equation       Interpret the solution, , to the system of two equations in and  geometrically.    To graph the lines, we rewrite each line in slope-intercept form  This tells us the first line passes through the points and , and the second line passes through the points and . Plotting these lines, we can see that is the only point of intersection.   The geometric interpretation of the solution to the system.   Two lines that cross at the point (1, 2).   The graph shows a blue line and a red line on a coordinate grid from to on both axes. The blue line is the graph of and passes through and . The red line is the graph of and passes through and . These points are marked with dots, and the two lines cross only at .        f(x)=3*x-1  g(x)=x+1                Dependent Systems  A slightly stranger way for a linear system in the variables and to have a solution is when the lines are the same. In this case, there are infinitely many solutions.    We say a system of linear equations is dependent   Linear System  Dependent  if there are infinitely many solutions to the system.      Verify geometrically that the system has infinitely many solutions.    First, convert each of the lines to slope-intercept form : and We can see in this form that they are the same line, so they intersect infinitely many times. Moreover, the points of intersection all have the form    The solutions to the system   A single line with negative slope on a coordinate grid.   The graph shows one blue line on a coordinate grid from to on both axes. The line is the graph of , so it crosses the -axis at and the -axis at . It falls from left to right, and its points are the solutions to the system.        f(x)=-x\/2+2            Consistency  In general, a system is not guaranteed to have any solutions. The simplest way this can happen is if two lines in the system are parallel . However, if there are more than two lines, then the system may fail to have any solutions even if no two lines are parallel.    We say a linear system is consistent   Linear System  Consistent  if there is at least one solution. Otherwise, we say the linear system is inconsistent .  Linear System  Inconsistent        Verify geometrically that the system does not have any solutions.    A solution would correspond to a common point of intersection for all three lines. We graph each line by finding two points on each line   The line passes through the points and     The line passes through the points and     The line passes through the points and    When we plot the lines, we can see that each pair intersects, but there is no one point through which all three pass.   The graph of three lines with no common point of intersection   Three lines on a coordinate grid, each pair crossing at a different point.   The graph shows three lines on a coordinate grid from to on both axes. The blue line is the graph of and passes through and . The red line is the graph of and passes through and . The green line is the graph of and passes through and . Each pair of lines intersects, but the three lines do not all pass through a single point.        f(x)=2*x\/3+2  g(x)=-x\/2+1  h(x)=-4*x+4                    Characterizing Solutions  It is a surprising fact of linear algebra that this essentially characterizes the behavior of every linear system regardless of the number of variables and equations. That is to say, there are three possible behaviors for a linear system:   The system is inconsistent ( no solutions),    The system has exactly one solution, or    The system has infinitely many solutions.       Finding Solutions Algebraically  The simplest way to find solutions to a linear system in two variables is to use a method called substitution   Linear System  Substitution  The method relies on solving one equation in the system for a single variable of your choice and then substituting that into the other equations.    Use substitution to solve the system     The simplest equation to solve for one variable is the second. We simply add to both sides of the equation to find . When we substitute this into the other equation to obtain Divide both side by to see that . Therefore the system has exactly one solution, .       For each system below, sketch a graph of the lines and determine whether the system is consistent or inconsistent. If the system is consistent, find all solutions. Express the solutions as a set and plot them.                                              "
},
{
  "id": "def-system_lines",
  "level": "2",
  "url": "sec-sytems_of_lines.html#def-system_lines",
  "type": "Definition",
  "number": "4.1.1",
  "title": "",
  "body": "  A system of linear equations in the variables and   Linear System  Two Variables  is a collection of equations   A solution   Linear System  Two Variables  Solution  to the system is a point that is a solution for every equation in the system.   "
},
{
  "id": "subsec-systems_of_linear_equations_in_two_variables-4",
  "level": "2",
  "url": "sec-sytems_of_lines.html#subsec-systems_of_linear_equations_in_two_variables-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "intersection "
},
{
  "id": "subsec-systems_of_linear_equations_in_two_variables-5",
  "level": "2",
  "url": "sec-sytems_of_lines.html#subsec-systems_of_linear_equations_in_two_variables-5",
  "type": "Example",
  "number": "4.1.2",
  "title": "",
  "body": "  Verify that is a solution to the system of two equations in and      We must verify that is a solution for both equations. For the first equation, and for the second equation    "
},
{
  "id": "subsec-systems_of_linear_equations_in_two_variables-6",
  "level": "2",
  "url": "sec-sytems_of_lines.html#subsec-systems_of_linear_equations_in_two_variables-6",
  "type": "Example",
  "number": "4.1.3",
  "title": "",
  "body": "  Interpret the solution, , to the system of two equations in and  geometrically.    To graph the lines, we rewrite each line in slope-intercept form  This tells us the first line passes through the points and , and the second line passes through the points and . Plotting these lines, we can see that is the only point of intersection.   The geometric interpretation of the solution to the system.   Two lines that cross at the point (1, 2).   The graph shows a blue line and a red line on a coordinate grid from to on both axes. The blue line is the graph of and passes through and . The red line is the graph of and passes through and . These points are marked with dots, and the two lines cross only at .        f(x)=3*x-1  g(x)=x+1             "
},
{
  "id": "subsec-dependent_systems-3",
  "level": "2",
  "url": "sec-sytems_of_lines.html#subsec-dependent_systems-3",
  "type": "Definition",
  "number": "4.1.5",
  "title": "",
  "body": "  We say a system of linear equations is dependent   Linear System  Dependent  if there are infinitely many solutions to the system.   "
},
{
  "id": "subsec-dependent_systems-4",
  "level": "2",
  "url": "sec-sytems_of_lines.html#subsec-dependent_systems-4",
  "type": "Example",
  "number": "4.1.6",
  "title": "",
  "body": "  Verify geometrically that the system has infinitely many solutions.    First, convert each of the lines to slope-intercept form : and We can see in this form that they are the same line, so they intersect infinitely many times. Moreover, the points of intersection all have the form    The solutions to the system   A single line with negative slope on a coordinate grid.   The graph shows one blue line on a coordinate grid from to on both axes. The line is the graph of , so it crosses the -axis at and the -axis at . It falls from left to right, and its points are the solutions to the system.        f(x)=-x\/2+2         "
},
{
  "id": "def-inconsistent",
  "level": "2",
  "url": "sec-sytems_of_lines.html#def-inconsistent",
  "type": "Definition",
  "number": "4.1.8",
  "title": "",
  "body": "  We say a linear system is consistent   Linear System  Consistent  if there is at least one solution. Otherwise, we say the linear system is inconsistent .  Linear System  Inconsistent     "
},
{
  "id": "subsec-consistency-4",
  "level": "2",
  "url": "sec-sytems_of_lines.html#subsec-consistency-4",
  "type": "Example",
  "number": "4.1.9",
  "title": "",
  "body": "  Verify geometrically that the system does not have any solutions.    A solution would correspond to a common point of intersection for all three lines. We graph each line by finding two points on each line   The line passes through the points and     The line passes through the points and     The line passes through the points and    When we plot the lines, we can see that each pair intersects, but there is no one point through which all three pass.   The graph of three lines with no common point of intersection   Three lines on a coordinate grid, each pair crossing at a different point.   The graph shows three lines on a coordinate grid from to on both axes. The blue line is the graph of and passes through and . The red line is the graph of and passes through and . The green line is the graph of and passes through and . Each pair of lines intersects, but the three lines do not all pass through a single point.        f(x)=2*x\/3+2  g(x)=-x\/2+1  h(x)=-4*x+4                 "
},
{
  "id": "finding_solutions_algebraically-2",
  "level": "2",
  "url": "sec-sytems_of_lines.html#finding_solutions_algebraically-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "substitution "
},
{
  "id": "finding_solutions_algebraically-3",
  "level": "2",
  "url": "sec-sytems_of_lines.html#finding_solutions_algebraically-3",
  "type": "Example",
  "number": "4.1.11",
  "title": "",
  "body": "  Use substitution to solve the system     The simplest equation to solve for one variable is the second. We simply add to both sides of the equation to find . When we substitute this into the other equation to obtain Divide both side by to see that . Therefore the system has exactly one solution, .   "
},
{
  "id": "exercises-sytems_of_lines-2",
  "level": "2",
  "url": "sec-sytems_of_lines.html#exercises-sytems_of_lines-2",
  "type": "Exercise",
  "number": "4.1.6.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-sytems_of_lines-3",
  "level": "2",
  "url": "sec-sytems_of_lines.html#exercises-sytems_of_lines-3",
  "type": "Exercise",
  "number": "4.1.6.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-sytems_of_lines-4",
  "level": "2",
  "url": "sec-sytems_of_lines.html#exercises-sytems_of_lines-4",
  "type": "Exercise",
  "number": "4.1.6.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-sytems_of_lines-5",
  "level": "2",
  "url": "sec-sytems_of_lines.html#exercises-sytems_of_lines-5",
  "type": "Exercise",
  "number": "4.1.6.4",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-sytems_of_lines-6",
  "level": "2",
  "url": "sec-sytems_of_lines.html#exercises-sytems_of_lines-6",
  "type": "Exercise",
  "number": "4.1.6.5",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-sytems_of_lines-7",
  "level": "2",
  "url": "sec-sytems_of_lines.html#exercises-sytems_of_lines-7",
  "type": "Exercise",
  "number": "4.1.6.6",
  "title": "",
  "body": "      "
},
{
  "id": "sec-sytems_of_planes",
  "level": "1",
  "url": "sec-sytems_of_planes.html",
  "type": "Section",
  "number": "4.2",
  "title": "Three Dimensions",
  "body": " Three Dimensions   When we increase the number of variables in a linear system, we increase the dimension of the ambient space. For linear equations with two variables, and , we work in the Cartesian plane. Linear equations with three variables, , , and , require us to work in three dimensional space This adds additional complexity to the geometric interpretation of solutions to linear equations and systems. In particular, a linear equation in three variables no longer represents a line, but rather a plane  a figure in space that looks like the Cartesian plane. Since this is not a course on linear algebra or multivariable calculus two courses dedicated to the study of higher dimensional spaces we will leave our discussion of the geometry at that, and focus on solving systems algebraically.    Systems of Linear Equations in Three Variables  The same terminology and intuition from linear systems in two variables apply to systems of linear equations in three variables. First, we start with an adaptation of solutions to equations in two variables to three variables.   Solution to an Equation in Three Variables   A solution   Equation  Solution  Three Variables  to an equation in the variables , , and is an ordered pair that make the equation true when   the first coordinate, , is substituted into the equation for ,    the second coordinate, , is substituted into the equation for , and    the third coordinate, , is substituted into the equation for .       Next, we generalize the notion of a linear equation from two variables to three.   Standard Form a Linear Equation in Three Variables   The standard form a linear equation   Equation  Line  Standard (Three Variables)  in the variables , , and is where , , and are not all zero.    Now, the notion of a linear system in three variables generalizes naturally.    A system of linear equations in the variables , , and   Linear System  Three Variables  is a collection of equations   A solution   Linear System  Three Variables  Solution  to the system is a point that is a solution for every equation in the system.      Solving Linear Systems with Three Equations  Fortunately, the method of substitution also generalizes naturally. To solve a system of equations in three variables, solve one equation of your choosing for one of the variables and substitute into the other equations. This reduces to a linear system in two equations, which we already know how to solve.    Solve the system     We choose to solve the last equation for in terms of : Substitute for in the other two equations to reduce to a system of two linear equations in the variables and , Subtract from both sides of the equation : Substitute into the equation to solve for : Finally, substitute into the equation for to find Therefore there is exactly one solution to the system, .    Unlike linear systems with two equations, it is possible for to obtain a dependent system even when the equations are not the same.    Solve the system     Solve the first equation for in terms of and : Substitute for in the second equation to obtain and solve for in terms of  Finally, substitute into the equation to obtain Therefore the solutions to this system form the line in         Solve each system below. If the system is consistent, express the solutions as a set.                                              "
},
{
  "id": "sec-sytems_of_planes-2-1",
  "level": "2",
  "url": "sec-sytems_of_planes.html#sec-sytems_of_planes-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "plane "
},
{
  "id": "def-solution_3d",
  "level": "2",
  "url": "sec-sytems_of_planes.html#def-solution_3d",
  "type": "Definition",
  "number": "4.2.1",
  "title": "Solution to an Equation in Three Variables.",
  "body": " Solution to an Equation in Three Variables   A solution   Equation  Solution  Three Variables  to an equation in the variables , , and is an ordered pair that make the equation true when   the first coordinate, , is substituted into the equation for ,    the second coordinate, , is substituted into the equation for , and    the third coordinate, , is substituted into the equation for .      "
},
{
  "id": "def-linear_equation_3d",
  "level": "2",
  "url": "sec-sytems_of_planes.html#def-linear_equation_3d",
  "type": "Definition",
  "number": "4.2.2",
  "title": "Standard Form a Linear Equation in Three Variables.",
  "body": " Standard Form a Linear Equation in Three Variables   The standard form a linear equation   Equation  Line  Standard (Three Variables)  in the variables , , and is where , , and are not all zero.   "
},
{
  "id": "def-system_planes",
  "level": "2",
  "url": "sec-sytems_of_planes.html#def-system_planes",
  "type": "Definition",
  "number": "4.2.3",
  "title": "",
  "body": "  A system of linear equations in the variables , , and   Linear System  Three Variables  is a collection of equations   A solution   Linear System  Three Variables  Solution  to the system is a point that is a solution for every equation in the system.   "
},
{
  "id": "subsec-solving_linear_systems_with_three_equations-3",
  "level": "2",
  "url": "sec-sytems_of_planes.html#subsec-solving_linear_systems_with_three_equations-3",
  "type": "Example",
  "number": "4.2.4",
  "title": "",
  "body": "  Solve the system     We choose to solve the last equation for in terms of : Substitute for in the other two equations to reduce to a system of two linear equations in the variables and , Subtract from both sides of the equation : Substitute into the equation to solve for : Finally, substitute into the equation for to find Therefore there is exactly one solution to the system, .   "
},
{
  "id": "subsec-solving_linear_systems_with_three_equations-5",
  "level": "2",
  "url": "sec-sytems_of_planes.html#subsec-solving_linear_systems_with_three_equations-5",
  "type": "Example",
  "number": "4.2.5",
  "title": "",
  "body": "  Solve the system     Solve the first equation for in terms of and : Substitute for in the second equation to obtain and solve for in terms of  Finally, substitute into the equation to obtain Therefore the solutions to this system form the line in     "
},
{
  "id": "exercises-sytems_of_planes-2",
  "level": "2",
  "url": "sec-sytems_of_planes.html#exercises-sytems_of_planes-2",
  "type": "Exercise",
  "number": "4.2.3.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-sytems_of_planes-3",
  "level": "2",
  "url": "sec-sytems_of_planes.html#exercises-sytems_of_planes-3",
  "type": "Exercise",
  "number": "4.2.3.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-sytems_of_planes-4",
  "level": "2",
  "url": "sec-sytems_of_planes.html#exercises-sytems_of_planes-4",
  "type": "Exercise",
  "number": "4.2.3.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-sytems_of_planes-5",
  "level": "2",
  "url": "sec-sytems_of_planes.html#exercises-sytems_of_planes-5",
  "type": "Exercise",
  "number": "4.2.3.4",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-sytems_of_planes-6",
  "level": "2",
  "url": "sec-sytems_of_planes.html#exercises-sytems_of_planes-6",
  "type": "Exercise",
  "number": "4.2.3.5",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-sytems_of_planes-7",
  "level": "2",
  "url": "sec-sytems_of_planes.html#exercises-sytems_of_planes-7",
  "type": "Exercise",
  "number": "4.2.3.6",
  "title": "",
  "body": "      "
},
{
  "id": "sec-alg_comb_functions",
  "level": "1",
  "url": "sec-alg_comb_functions.html",
  "type": "Section",
  "number": "5.1",
  "title": "Algebraic Combinations of Functions",
  "body": " Algebraic Combinations of Functions   The simplest way to construct new functions from existing functions is to use the four arithmetic operations.    Sums and Differences of Functions   Sum of Functions      Sum of and    Assume and are functions. The sum   Function  Sum  of and is the function defined by      Suppose and are functions. Since addition of real numbers is commutative the order of addition of functions is also commutative because That is to say or, in words, the sum of and is the same as the sum of and .    Difference of Functions      Difference of and    Assume and are functions. The difference   Function  Difference  of and is the function defined by       Consider the functions defined by and defined by . Find the domain of the sum of and , and an expression for .    The intersection of the domains is so the sum of and is the function defined by   In particular, we can evaluate at by       Consider the functions defined by and defined by . Find the domain of the difference of and , and an expression for .    The intersection of the domains is so the difference of and is the function defined by   In particular, we can evaluate at by      Unlike the sum of functions, the difference of functions is not commutative .     Consider the functions defined by and defined by . Find the domain of the difference of and , and an expression for . Conclude that as functions.    The intersection of the domains is so the difference of and is the function defined by   We can see this is not the same as the function because       Products and Ratios of Functions   Product of Functions      Product of and    Assume and are functions. The product   Function  Product  of and is the function defined by      Suppose and are functions that output real numbers. Since multiplication of real numbers is commutative the order of multiplication of functions is also commutative because That is to say or, in words, the product of and is the same as the product of and .    Ratio of Functions      Ratio of and    Assume and are functions, and for every , . The ratio   Function  Ratio  of and is the function defined by       Consider the functions defined by and defined by . Find the domain of the product of and , and an expression for .    The intersection of the domains is so the product of and is the function defined by   In particular, we can evaluate at by       Consider the functions defined by and defined by . Find the domain of the ratio of and , and an expression for .    The function is non-zero on the set The intersection with the domain of is the set of positive real numbers so the ratio of and is the function defined by   In particular, we can evaluate at by      Unlike the sum and product of functions, the ratio of functions is not commutative .     Consider the functions defined by and defined by . Find the domain of the ratio of and , and an expression for . Conclude that as functions.    The function is non-zero on the set . The intersection with the domain of is the set of positive real numbers so the ratio of and is the function defined by   In particular, we can evaluate at to see        For each of the functions below, find an expression for the algebraic combination. Specify the domain, codomain, and range of the combination.     Find the sum of and .      Find the difference of and .      Find the product of and .      Find the ratio of and .      Find an expression for the function , where and .      Find an expression for the function , where and .     "
},
{
  "id": "def-sum_functions",
  "level": "2",
  "url": "sec-alg_comb_functions.html#def-sum_functions",
  "type": "Definition",
  "number": "5.1.1",
  "title": "Sum of Functions.",
  "body": " Sum of Functions      Sum of and    Assume and are functions. The sum   Function  Sum  of and is the function defined by    "
},
{
  "id": "subsec-sum_diff_functions-3",
  "level": "2",
  "url": "sec-alg_comb_functions.html#subsec-sum_diff_functions-3",
  "type": "Remark",
  "number": "5.1.2",
  "title": "",
  "body": " Suppose and are functions. Since addition of real numbers is commutative the order of addition of functions is also commutative because That is to say or, in words, the sum of and is the same as the sum of and .  "
},
{
  "id": "def-difference_functions",
  "level": "2",
  "url": "sec-alg_comb_functions.html#def-difference_functions",
  "type": "Definition",
  "number": "5.1.3",
  "title": "Difference of Functions.",
  "body": " Difference of Functions      Difference of and    Assume and are functions. The difference   Function  Difference  of and is the function defined by    "
},
{
  "id": "subsec-sum_diff_functions-5",
  "level": "2",
  "url": "sec-alg_comb_functions.html#subsec-sum_diff_functions-5",
  "type": "Example",
  "number": "5.1.4",
  "title": "",
  "body": "  Consider the functions defined by and defined by . Find the domain of the sum of and , and an expression for .    The intersection of the domains is so the sum of and is the function defined by   In particular, we can evaluate at by    "
},
{
  "id": "subsec-sum_diff_functions-6",
  "level": "2",
  "url": "sec-alg_comb_functions.html#subsec-sum_diff_functions-6",
  "type": "Example",
  "number": "5.1.5",
  "title": "",
  "body": "  Consider the functions defined by and defined by . Find the domain of the difference of and , and an expression for .    The intersection of the domains is so the difference of and is the function defined by   In particular, we can evaluate at by    "
},
{
  "id": "subsec-sum_diff_functions-7",
  "level": "2",
  "url": "sec-alg_comb_functions.html#subsec-sum_diff_functions-7",
  "type": "Warning",
  "number": "5.1.6",
  "title": "",
  "body": " Unlike the sum of functions, the difference of functions is not commutative .  "
},
{
  "id": "subsec-sum_diff_functions-8",
  "level": "2",
  "url": "sec-alg_comb_functions.html#subsec-sum_diff_functions-8",
  "type": "Example",
  "number": "5.1.7",
  "title": "",
  "body": "  Consider the functions defined by and defined by . Find the domain of the difference of and , and an expression for . Conclude that as functions.    The intersection of the domains is so the difference of and is the function defined by   We can see this is not the same as the function because    "
},
{
  "id": "def-product_functions",
  "level": "2",
  "url": "sec-alg_comb_functions.html#def-product_functions",
  "type": "Definition",
  "number": "5.1.8",
  "title": "Product of Functions.",
  "body": " Product of Functions      Product of and    Assume and are functions. The product   Function  Product  of and is the function defined by    "
},
{
  "id": "subsec-products_and_ratios_of_functions-3",
  "level": "2",
  "url": "sec-alg_comb_functions.html#subsec-products_and_ratios_of_functions-3",
  "type": "Remark",
  "number": "5.1.9",
  "title": "",
  "body": " Suppose and are functions that output real numbers. Since multiplication of real numbers is commutative the order of multiplication of functions is also commutative because That is to say or, in words, the product of and is the same as the product of and .  "
},
{
  "id": "def-ratio_functions",
  "level": "2",
  "url": "sec-alg_comb_functions.html#def-ratio_functions",
  "type": "Definition",
  "number": "5.1.10",
  "title": "Ratio of Functions.",
  "body": " Ratio of Functions      Ratio of and    Assume and are functions, and for every , . The ratio   Function  Ratio  of and is the function defined by    "
},
{
  "id": "subsec-products_and_ratios_of_functions-5",
  "level": "2",
  "url": "sec-alg_comb_functions.html#subsec-products_and_ratios_of_functions-5",
  "type": "Example",
  "number": "5.1.11",
  "title": "",
  "body": "  Consider the functions defined by and defined by . Find the domain of the product of and , and an expression for .    The intersection of the domains is so the product of and is the function defined by   In particular, we can evaluate at by    "
},
{
  "id": "subsec-products_and_ratios_of_functions-6",
  "level": "2",
  "url": "sec-alg_comb_functions.html#subsec-products_and_ratios_of_functions-6",
  "type": "Example",
  "number": "5.1.12",
  "title": "",
  "body": "  Consider the functions defined by and defined by . Find the domain of the ratio of and , and an expression for .    The function is non-zero on the set The intersection with the domain of is the set of positive real numbers so the ratio of and is the function defined by   In particular, we can evaluate at by    "
},
{
  "id": "subsec-products_and_ratios_of_functions-7",
  "level": "2",
  "url": "sec-alg_comb_functions.html#subsec-products_and_ratios_of_functions-7",
  "type": "Warning",
  "number": "5.1.13",
  "title": "",
  "body": " Unlike the sum and product of functions, the ratio of functions is not commutative .  "
},
{
  "id": "subsec-products_and_ratios_of_functions-8",
  "level": "2",
  "url": "sec-alg_comb_functions.html#subsec-products_and_ratios_of_functions-8",
  "type": "Example",
  "number": "5.1.14",
  "title": "",
  "body": "  Consider the functions defined by and defined by . Find the domain of the ratio of and , and an expression for . Conclude that as functions.    The function is non-zero on the set . The intersection with the domain of is the set of positive real numbers so the ratio of and is the function defined by   In particular, we can evaluate at to see    "
},
{
  "id": "exercises-alg_comb_functions-2",
  "level": "2",
  "url": "sec-alg_comb_functions.html#exercises-alg_comb_functions-2",
  "type": "Exercise",
  "number": "5.1.3.1",
  "title": "",
  "body": "  Find the sum of and .   "
},
{
  "id": "exercises-alg_comb_functions-3",
  "level": "2",
  "url": "sec-alg_comb_functions.html#exercises-alg_comb_functions-3",
  "type": "Exercise",
  "number": "5.1.3.2",
  "title": "",
  "body": "  Find the difference of and .   "
},
{
  "id": "exercises-alg_comb_functions-4",
  "level": "2",
  "url": "sec-alg_comb_functions.html#exercises-alg_comb_functions-4",
  "type": "Exercise",
  "number": "5.1.3.3",
  "title": "",
  "body": "  Find the product of and .   "
},
{
  "id": "exercises-alg_comb_functions-5",
  "level": "2",
  "url": "sec-alg_comb_functions.html#exercises-alg_comb_functions-5",
  "type": "Exercise",
  "number": "5.1.3.4",
  "title": "",
  "body": "  Find the ratio of and .   "
},
{
  "id": "exercises-alg_comb_functions-6",
  "level": "2",
  "url": "sec-alg_comb_functions.html#exercises-alg_comb_functions-6",
  "type": "Exercise",
  "number": "5.1.3.5",
  "title": "",
  "body": "  Find an expression for the function , where and .   "
},
{
  "id": "exercises-alg_comb_functions-7",
  "level": "2",
  "url": "sec-alg_comb_functions.html#exercises-alg_comb_functions-7",
  "type": "Exercise",
  "number": "5.1.3.6",
  "title": "",
  "body": "  Find an expression for the function , where and .   "
},
{
  "id": "sec-rational_functions",
  "level": "1",
  "url": "sec-rational_functions.html",
  "type": "Section",
  "number": "5.2",
  "title": "Rational Functions",
  "body": " Rational Functions   A special case of ratios of functions arise when both the numerator and denominator are polynomials. These functions are of significant importance in many areas of mathematics, as well as its applications.    The Domain of a Rational Function    A rational function is a function of the form where and are polynomial functions.    Since polynomial functions always have domain and codomain , the domain of the rational function is the set     Find the domain of the rational function     This expression is undefined whenever Since the only solutions to this equation are and , the domain of is This is the set of all numbers except and , which we can express as the union of intervals       Simplifying Rational Functions  Recall that we always write rational numbers in lowest terms. For example, instead of writing , we cancel the common factor of in the numerator and denominator to write . The same is true for rational functions, although some extra care is required.    Simplify the function defined by in lowest terms. What is the domain of this simplified function?    To simplify the expression, factor the numerator as and cancel the common factors in the numerator and denominator   It is important to remember that this simplification only holds for elements of the domain of the function ! This says that is equal to the function defined by . However, the function defined by is not equal to the function because the functions and do not have the same domain.      Sums and Differences of Rational Functions  Recall that in order to add or subtract rational numbers, we must find a common denominator. For example, to add and , we use the common denominator  The same is true for rational functions, provided we are careful with the denominator.    Find the sum of the rational functions defined by What is the domain of this function?    To add these functions, we must first find a common denominator. We use the least common multiple of and , which is Once we have the common denominator, the process of adding rational functions is nearly the same as for rational numbers:   By , the function is only defined where both of and are defined. Therefore the sum of and is the function defined by       Products and Ratios of Rational Functions  Recall that when we multiply two rational numbers we multiply the numerators and denominators. For example, When we divide one rational number by another, we multiply the one by the reciprocal of the other. For example The same is true for products and ratios of rational functions.    Find the product of the rational functions defined by     We multiply the rational functions by multiplying the numerators and the denominators   By , the function is only defined where both  and are defined. Therefore product of and is the function defined by       Find the ratio of the rational functions defined by     We can divide these rational functions by multiplying by the reciprocal of :   By , the function is only defined where both  and are defined and  is non-zero. Therefore is the function defined by       Rational Equations and Inequalities  Just as with polynomials, we may wish to solve equations or inequalities involving rational functions. Fortunately, with some care, rational equations and inequalities quickly reduce to polynomial equations or inequalities by simply multiplying both sides by the denominator.  Rational inequalities are defined nearly identically to polynomial inequalities.   Rational Inequality   Assume and are polynomial functions. A rational inequality   Inequality  Rational  is a relation of the form    ,     ,     , or     .       The solutions are also similarly defined.   Solution to a Rational Inequality   A solution   Inequality  Solution  to an inequality in the variable is a number that makes the expression true when is substituted for .      Solve the equation     First we note the domain of the rational function is the set As long as , we may multiply both sides of the equation by the non-zero quantity to obtain the polynomial equation Therefore the two solutions are and       Solve the rational inequality     First, we must place the inequality in the form We do this using the operations above   Once the inequality is in the proper form, our goal is to reduce from a rational inequality to one or more polynomial inequalities. The tricky part is dealing with the sign of the denominator. We observe that the denominator is positive on the set and negative on . Since multiplying both sides of an inequality reverses the inequality we must handle these two regions separately.  When , we obtain the polynomial inequality The quadratic is a downward facing parabola with roots at . Since it follows that the inequality holds on all of .   Solutions to the inequality   A downward-opening parabola with the portion of the x-axis between the dashed lines at x = -2 and x = 2 highlighted.   The graph shows the blue parabola on a coordinate grid from to on both axes. The parabola opens downward with its highest point at , and it crosses the -axis at and . These three points are marked and labeled. Dashed vertical lines are drawn at and , and the segment of the -axis between them is highlighted in red. The red segment lies between the two -intercepts, where the parabola is above the -axis.        f(x)=-2*x^2+11       (\\sqrt{\\frac{11}{2}},0)    (-\\sqrt{\\frac{11}{2}},0)    (0,11)        When , we obtain the polynomial inequality Again, as the quadratic is a downward facing parabola with roots at , the solutions to this inequality are on the left- and right-hand sides of the roots    Solutions to the inequality   A downward-opening parabola with the parts of the x-axis outside its two x-intercepts highlighted.   The graph shows the blue parabola on a coordinate grid from to on both axes. The parabola opens downward with its highest point at , and it crosses the -axis at and . These three points are marked and labeled. The part of the -axis to the left of the left intercept and the part to the right of the right intercept are highlighted in red, and both continue to the edges of the grid. On these parts of the axis the parabola is on or below the -axis.        f(x)=-2*x^2+11      (\\sqrt{\\frac{11}{2}},0)    (-\\sqrt{\\frac{11}{2}},0)    (0,11)        Combining the solutions to each part, we obtain the solution to the rational inequality        Solve the following rational inequalities.                                              "
},
{
  "id": "def-rational_function",
  "level": "2",
  "url": "sec-rational_functions.html#def-rational_function",
  "type": "Definition",
  "number": "5.2.1",
  "title": "",
  "body": "  A rational function is a function of the form where and are polynomial functions.   "
},
{
  "id": "subsec-the_domain_of_a_rational_function-4",
  "level": "2",
  "url": "sec-rational_functions.html#subsec-the_domain_of_a_rational_function-4",
  "type": "Example",
  "number": "5.2.2",
  "title": "",
  "body": "  Find the domain of the rational function     This expression is undefined whenever Since the only solutions to this equation are and , the domain of is This is the set of all numbers except and , which we can express as the union of intervals    "
},
{
  "id": "subsec-simplifying_rational_functions-3",
  "level": "2",
  "url": "sec-rational_functions.html#subsec-simplifying_rational_functions-3",
  "type": "Example",
  "number": "5.2.3",
  "title": "",
  "body": "  Simplify the function defined by in lowest terms. What is the domain of this simplified function?    To simplify the expression, factor the numerator as and cancel the common factors in the numerator and denominator   It is important to remember that this simplification only holds for elements of the domain of the function ! This says that is equal to the function defined by . However, the function defined by is not equal to the function because the functions and do not have the same domain.   "
},
{
  "id": "subsec-sums_and_differences_of_rational_functions-3",
  "level": "2",
  "url": "sec-rational_functions.html#subsec-sums_and_differences_of_rational_functions-3",
  "type": "Example",
  "number": "5.2.4",
  "title": "",
  "body": "  Find the sum of the rational functions defined by What is the domain of this function?    To add these functions, we must first find a common denominator. We use the least common multiple of and , which is Once we have the common denominator, the process of adding rational functions is nearly the same as for rational numbers:   By , the function is only defined where both of and are defined. Therefore the sum of and is the function defined by    "
},
{
  "id": "subsec-products_and_ratios_of_rational_functions-3",
  "level": "2",
  "url": "sec-rational_functions.html#subsec-products_and_ratios_of_rational_functions-3",
  "type": "Example",
  "number": "5.2.5",
  "title": "",
  "body": "  Find the product of the rational functions defined by     We multiply the rational functions by multiplying the numerators and the denominators   By , the function is only defined where both  and are defined. Therefore product of and is the function defined by    "
},
{
  "id": "subsec-products_and_ratios_of_rational_functions-4",
  "level": "2",
  "url": "sec-rational_functions.html#subsec-products_and_ratios_of_rational_functions-4",
  "type": "Example",
  "number": "5.2.6",
  "title": "",
  "body": "  Find the ratio of the rational functions defined by     We can divide these rational functions by multiplying by the reciprocal of :   By , the function is only defined where both  and are defined and  is non-zero. Therefore is the function defined by    "
},
{
  "id": "def-rational_ineq",
  "level": "2",
  "url": "sec-rational_functions.html#def-rational_ineq",
  "type": "Definition",
  "number": "5.2.7",
  "title": "Rational Inequality.",
  "body": " Rational Inequality   Assume and are polynomial functions. A rational inequality   Inequality  Rational  is a relation of the form    ,     ,     , or     .      "
},
{
  "id": "def-solution_rational_inequality",
  "level": "2",
  "url": "sec-rational_functions.html#def-solution_rational_inequality",
  "type": "Definition",
  "number": "5.2.8",
  "title": "Solution to a Rational Inequality.",
  "body": " Solution to a Rational Inequality   A solution   Inequality  Solution  to an inequality in the variable is a number that makes the expression true when is substituted for .   "
},
{
  "id": "subsec-rational_equations_and_inequalities-7",
  "level": "2",
  "url": "sec-rational_functions.html#subsec-rational_equations_and_inequalities-7",
  "type": "Example",
  "number": "5.2.9",
  "title": "",
  "body": "  Solve the equation     First we note the domain of the rational function is the set As long as , we may multiply both sides of the equation by the non-zero quantity to obtain the polynomial equation Therefore the two solutions are and    "
},
{
  "id": "subsec-rational_equations_and_inequalities-8",
  "level": "2",
  "url": "sec-rational_functions.html#subsec-rational_equations_and_inequalities-8",
  "type": "Example",
  "number": "5.2.10",
  "title": "",
  "body": "  Solve the rational inequality     First, we must place the inequality in the form We do this using the operations above   Once the inequality is in the proper form, our goal is to reduce from a rational inequality to one or more polynomial inequalities. The tricky part is dealing with the sign of the denominator. We observe that the denominator is positive on the set and negative on . Since multiplying both sides of an inequality reverses the inequality we must handle these two regions separately.  When , we obtain the polynomial inequality The quadratic is a downward facing parabola with roots at . Since it follows that the inequality holds on all of .   Solutions to the inequality   A downward-opening parabola with the portion of the x-axis between the dashed lines at x = -2 and x = 2 highlighted.   The graph shows the blue parabola on a coordinate grid from to on both axes. The parabola opens downward with its highest point at , and it crosses the -axis at and . These three points are marked and labeled. Dashed vertical lines are drawn at and , and the segment of the -axis between them is highlighted in red. The red segment lies between the two -intercepts, where the parabola is above the -axis.        f(x)=-2*x^2+11       (\\sqrt{\\frac{11}{2}},0)    (-\\sqrt{\\frac{11}{2}},0)    (0,11)        When , we obtain the polynomial inequality Again, as the quadratic is a downward facing parabola with roots at , the solutions to this inequality are on the left- and right-hand sides of the roots    Solutions to the inequality   A downward-opening parabola with the parts of the x-axis outside its two x-intercepts highlighted.   The graph shows the blue parabola on a coordinate grid from to on both axes. The parabola opens downward with its highest point at , and it crosses the -axis at and . These three points are marked and labeled. The part of the -axis to the left of the left intercept and the part to the right of the right intercept are highlighted in red, and both continue to the edges of the grid. On these parts of the axis the parabola is on or below the -axis.        f(x)=-2*x^2+11      (\\sqrt{\\frac{11}{2}},0)    (-\\sqrt{\\frac{11}{2}},0)    (0,11)        Combining the solutions to each part, we obtain the solution to the rational inequality    "
},
{
  "id": "exercises-rational_functions-2",
  "level": "2",
  "url": "sec-rational_functions.html#exercises-rational_functions-2",
  "type": "Exercise",
  "number": "5.2.6.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-rational_functions-3",
  "level": "2",
  "url": "sec-rational_functions.html#exercises-rational_functions-3",
  "type": "Exercise",
  "number": "5.2.6.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-rational_functions-4",
  "level": "2",
  "url": "sec-rational_functions.html#exercises-rational_functions-4",
  "type": "Exercise",
  "number": "5.2.6.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-rational_functions-5",
  "level": "2",
  "url": "sec-rational_functions.html#exercises-rational_functions-5",
  "type": "Exercise",
  "number": "5.2.6.4",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-rational_functions-6",
  "level": "2",
  "url": "sec-rational_functions.html#exercises-rational_functions-6",
  "type": "Exercise",
  "number": "5.2.6.5",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-rational_functions-7",
  "level": "2",
  "url": "sec-rational_functions.html#exercises-rational_functions-7",
  "type": "Exercise",
  "number": "5.2.6.6",
  "title": "",
  "body": "      "
},
{
  "id": "sec-composition",
  "level": "1",
  "url": "sec-composition.html",
  "type": "Section",
  "number": "5.3",
  "title": "Composition",
  "body": " Composition   When we study arithmetic in an elementary mathematics course, we focus primarily on operations that we can perform with numbers like addition and multiplication. While we have seen we can perform these same operations with functions, there is one operation that is particular to functions that we study here. Composition is important because it provides yet another way to create complicated functions from simpler functions.    Composition of Functions   Composition of Functions   Assume and are functions with . The composition   Function  Composition  of with is the function      Composition of with  defined by      It is important to ensure the range of the function is contained within the domain of the function . If not, the composition does not make sense.     The function defined by  cannot be composed with the function defined by because is not a real number when !      Consider the functions defined by and defined by . Find the composition of with .    The composition of with is the function defined by      The order of composition matters. Even if and are both well-defined and have the same domain, these two functions are not the same in general.     Consider the functions defined by and defined by . Find the composition of with . Verify that it is not the same as the composition of with .    The composition of with is the function defined by       Let be any non-zero real number and consider the function defined by . Find a simplified expression for the function     Write   For each value of , this function measures the slope of the line connecting the two points and . This line is often called the secant line and is often called the difference quotient . It is an extraordinarily important tool in Calculus.   The secant line through and   A parabola with a dashed line through two of its points.   The graph shows the parabola in blue, with its vertex at the origin, opening upward. Two points on the parabola are marked. The first lies on the left-hand side and is labeled , and the second lies on the right-hand side and is labeled . A red dashed line passes through the two points and rises from left to right.        f(x)=x^2  g(x)=x+2     (x, x^2)    \\left(x + h, (x + h)^2\\right)            Let be any non-zero real number and consider the function defined by . Find a simplified expression for the function     Write   The trick in the first step is often called rationalizing the numerator .  Rationalizing the Numerator  For positive real numbers and , the quantity is called the conjugate   Conjugate  of , and vise versa. Rationalizing is a trick that often comes in handy in calculus.       Compose each pair of functions. Find the implied domain, codomain, and range.      with        with        with        with        with        with      "
},
{
  "id": "def-function_comp",
  "level": "2",
  "url": "sec-composition.html#def-function_comp",
  "type": "Definition",
  "number": "5.3.1",
  "title": "Composition of Functions.",
  "body": " Composition of Functions   Assume and are functions with . The composition   Function  Composition  of with is the function      Composition of with  defined by    "
},
{
  "id": "subsec-composition_of_functions-3",
  "level": "2",
  "url": "sec-composition.html#subsec-composition_of_functions-3",
  "type": "Warning",
  "number": "5.3.2",
  "title": "",
  "body": " It is important to ensure the range of the function is contained within the domain of the function . If not, the composition does not make sense.  "
},
{
  "id": "subsec-composition_of_functions-4",
  "level": "2",
  "url": "sec-composition.html#subsec-composition_of_functions-4",
  "type": "Example",
  "number": "5.3.3",
  "title": "",
  "body": "  The function defined by  cannot be composed with the function defined by because is not a real number when !   "
},
{
  "id": "subsec-composition_of_functions-5",
  "level": "2",
  "url": "sec-composition.html#subsec-composition_of_functions-5",
  "type": "Example",
  "number": "5.3.4",
  "title": "",
  "body": "  Consider the functions defined by and defined by . Find the composition of with .    The composition of with is the function defined by    "
},
{
  "id": "subsec-composition_of_functions-6",
  "level": "2",
  "url": "sec-composition.html#subsec-composition_of_functions-6",
  "type": "Warning",
  "number": "5.3.5",
  "title": "",
  "body": " The order of composition matters. Even if and are both well-defined and have the same domain, these two functions are not the same in general.  "
},
{
  "id": "example-composition_not_commutative",
  "level": "2",
  "url": "sec-composition.html#example-composition_not_commutative",
  "type": "Example",
  "number": "5.3.6",
  "title": "",
  "body": "  Consider the functions defined by and defined by . Find the composition of with . Verify that it is not the same as the composition of with .    The composition of with is the function defined by    "
},
{
  "id": "subsec-composition_of_functions-8",
  "level": "2",
  "url": "sec-composition.html#subsec-composition_of_functions-8",
  "type": "Example",
  "number": "5.3.7",
  "title": "",
  "body": "  Let be any non-zero real number and consider the function defined by . Find a simplified expression for the function     Write   For each value of , this function measures the slope of the line connecting the two points and . This line is often called the secant line and is often called the difference quotient . It is an extraordinarily important tool in Calculus.   The secant line through and   A parabola with a dashed line through two of its points.   The graph shows the parabola in blue, with its vertex at the origin, opening upward. Two points on the parabola are marked. The first lies on the left-hand side and is labeled , and the second lies on the right-hand side and is labeled . A red dashed line passes through the two points and rises from left to right.        f(x)=x^2  g(x)=x+2     (x, x^2)    \\left(x + h, (x + h)^2\\right)         "
},
{
  "id": "subsec-composition_of_functions-9",
  "level": "2",
  "url": "sec-composition.html#subsec-composition_of_functions-9",
  "type": "Example",
  "number": "5.3.9",
  "title": "",
  "body": "  Let be any non-zero real number and consider the function defined by . Find a simplified expression for the function     Write   The trick in the first step is often called rationalizing the numerator .  Rationalizing the Numerator  For positive real numbers and , the quantity is called the conjugate   Conjugate  of , and vise versa. Rationalizing is a trick that often comes in handy in calculus.   "
},
{
  "id": "exercises-composition-2",
  "level": "2",
  "url": "sec-composition.html#exercises-composition-2",
  "type": "Exercise",
  "number": "5.3.2.1",
  "title": "",
  "body": "   with    "
},
{
  "id": "exercises-composition-3",
  "level": "2",
  "url": "sec-composition.html#exercises-composition-3",
  "type": "Exercise",
  "number": "5.3.2.2",
  "title": "",
  "body": "   with    "
},
{
  "id": "exercises-composition-4",
  "level": "2",
  "url": "sec-composition.html#exercises-composition-4",
  "type": "Exercise",
  "number": "5.3.2.3",
  "title": "",
  "body": "   with    "
},
{
  "id": "exercises-composition-5",
  "level": "2",
  "url": "sec-composition.html#exercises-composition-5",
  "type": "Exercise",
  "number": "5.3.2.4",
  "title": "",
  "body": "   with    "
},
{
  "id": "exercises-composition-6",
  "level": "2",
  "url": "sec-composition.html#exercises-composition-6",
  "type": "Exercise",
  "number": "5.3.2.5",
  "title": "",
  "body": "   with    "
},
{
  "id": "exercises-composition-7",
  "level": "2",
  "url": "sec-composition.html#exercises-composition-7",
  "type": "Exercise",
  "number": "5.3.2.6",
  "title": "",
  "body": "   with    "
},
{
  "id": "sec-inverses",
  "level": "1",
  "url": "sec-inverses.html",
  "type": "Section",
  "number": "5.4",
  "title": "Composition Inverses",
  "body": " Composition Inverses   In keeping with the analogy with operations on numbers, recall the operations of addition and multiplication both have distinguished elements. The number is called the additive identity   Identity  Additive  because every real number remains unchanged when is added to it   Similarly, the number is called the multiplicative identity   Identity  Multiplicative  because every real number remains unchanged when it is multiplied by      Identities  We introduced the idea of an identity using two familiar operations to highlight that the identity element depends on the operation. However, the essential behavior of the identity element is the same: when we perform the operation using the identity, nothing changes. This tells us exactly how the identity element for the function composition operation should behave.   Identity Function   Assume is a set. The identity function on is the function defined by     As we have already seen, the order of function composition matters. Complicating matters more, not all functions can be composed. For a function ,   the composition only makes sense when the domain of contains the range of , and    the composition only makes sense when the range of is contained in the domain of .   For this reason, there is not one single identity function that satisfies the condition and .  Instead, we need to consider the identity functions on the domain and codomain of . The identity function on satisfies because and the identity function on satisfies because .    Composition Inverses  The identity elements for these operations are important because they provide a method for \"undoing\" the operation. This is easiest to understand by considering addition and multiplication first. For any real number , the additive inverse   Inverse  Additive  is the real number that satisfies If we add the number to another number , then we obtain the number . We can \"undo\" this operation by performing the operation \"add the additive inverse of \" -- which we normally just call \"subtract \" -- in the sense that Similarly, we note that the operation \"add c\" will \"undo\" the operation \"subtract \" in the sense that   The operations \"add \" and \"subtract \" define functions and by We can view and in terms of composition:          The story is similar for multiplication. For any non-zero real number , the multiplicative inverse   Inverse  Multiplicative  of is the real number that satisfies Multiplication by and division by define functions by Just as with addition, these two functions \"undo\" one another in the sense that          These are two canonical examples of functions that are invertible , and the ideas captured in inverting addition and multiplication motivate the more general definition.   Composition Inverse   Assume is a function. The composition inverse , if it exists, is a function that satisfies or, equivalently, for every , and for every , .  If has a composition inverse, then we say is invertible .  Function  Invertible       Mathematicians commonly use the word \"inverse\" or \"invertible\" without explicitly stating the operation. It is important to infer the meaning from the context. If the object being discussed is a function, then \"inverse\" means composition inverse, not multiplicative inverse. That is to say,   In order to avoid confusion, we will avoid using the notation and write either or whenever we refer to a fraction with the function in the denominator.     Properties of Invertible Functions  For a function with a composition inverse, the codomain of and the domain of agree. For every , the element satisfies by definition. This provides useful information about the range of an invertible function .    If is a function with a composition inverse, then the range of is     The definition of a composition inverse is symmetric in the sense that the inverse of is and the inverse of is .    If is a function with inverse , then has a composition inverse and      In the language of , the functions \"add \" and \"subtract \" are a pair of inverse functions   Similarly, the functions \"multiply by \" and \"divide by \" are a pair of inverse functions     In general, a linear function is invertible if . To evaluate at the real number , we perform the following operations   Multiply by ,    Add to .   This allows us to decompose as the function \"add \" composed with the function \"multiply by \" Since each function is invertible, we can invert by performing the inverse operations in reverse order, like peeling back the layers of an onion.  Write for the result of applying to . We would invert (or \"undo\") the operation of applying to by performing the operations   Subtract from     Divide by ( Important: This is why we required !)   Note this is equivalent to solving the equation for in terms of   In the language of , the inverse of is the composition   Finally, we can check these are in fact inverses of one another by checking the two compositions explicitly:                                         Our observations about compositions of invertible functions in are true in general.    Assume and are invertible functions. If the composition is well-defined, then is invertible and     As a final example, we illustrate why it is necessary to pay close attention to the domain of a function.   Consider the quadratic function defined by . This function is not invertible .  To see why, we must observe that if an inverse function exists, then by , it must have the form and for every positive number , we must assign a single number such that   However, there are always two such values: a positive number, , and its negative, . This means we must choose one of these two values to be . Unfortunately, both decisions fail to produce an inverse for .  If we decide that is the positive number such that , then   On the other hand, if we decide that is the negative number such that , then Fortunately, these two problems suggest simple solutions.  In the first case, we simply exclude the negative numbers from the domain of . This operation is called restriction   Function  Restriction  and produces a new function defined by . This function becomes invertible and its inverse is the principle square root function   Function  Square Root   defined by . For every non-negative number ,          In the second case, we restrict the domain of to the negative numbers. This produces a new function defined by . The function is invertible and its inverse is the function defined by . For every non-negative real number ,              For each function below, determine a subset of the domain where the function is invertible. Find the range of the function on that interval, then find the inverse. Indicate the domain and range of the inverse.      .       .       .       .     "
},
{
  "id": "inverses-intro-1",
  "level": "2",
  "url": "sec-inverses.html#inverses-intro-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "additive identity "
},
{
  "id": "inverses-intro-2",
  "level": "2",
  "url": "sec-inverses.html#inverses-intro-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "multiplicative identity "
},
{
  "id": "subsec-identities-3",
  "level": "2",
  "url": "sec-inverses.html#subsec-identities-3",
  "type": "Definition",
  "number": "5.4.1",
  "title": "Identity Function.",
  "body": " Identity Function   Assume is a set. The identity function on is the function defined by    "
},
{
  "id": "subsec-comp_inverses-2",
  "level": "2",
  "url": "sec-inverses.html#subsec-comp_inverses-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "additive inverse "
},
{
  "id": "subsec-comp_inverses-5",
  "level": "2",
  "url": "sec-inverses.html#subsec-comp_inverses-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "multiplicative inverse "
},
{
  "id": "def-composition_inverse",
  "level": "2",
  "url": "sec-inverses.html#def-composition_inverse",
  "type": "Definition",
  "number": "5.4.2",
  "title": "Composition Inverse.",
  "body": " Composition Inverse   Assume is a function. The composition inverse , if it exists, is a function that satisfies or, equivalently, for every , and for every , .  If has a composition inverse, then we say is invertible .  Function  Invertible     "
},
{
  "id": "subsec-comp_inverses-9",
  "level": "2",
  "url": "sec-inverses.html#subsec-comp_inverses-9",
  "type": "Warning",
  "number": "5.4.3",
  "title": "",
  "body": " Mathematicians commonly use the word \"inverse\" or \"invertible\" without explicitly stating the operation. It is important to infer the meaning from the context. If the object being discussed is a function, then \"inverse\" means composition inverse, not multiplicative inverse. That is to say,   In order to avoid confusion, we will avoid using the notation and write either or whenever we refer to a fraction with the function in the denominator.  "
},
{
  "id": "thm-invertible_is_surjective",
  "level": "2",
  "url": "sec-inverses.html#thm-invertible_is_surjective",
  "type": "Theorem",
  "number": "5.4.4",
  "title": "",
  "body": "  If is a function with a composition inverse, then the range of is    "
},
{
  "id": "subsec-props_invertible-5",
  "level": "2",
  "url": "sec-inverses.html#subsec-props_invertible-5",
  "type": "Theorem",
  "number": "5.4.5",
  "title": "",
  "body": "  If is a function with inverse , then has a composition inverse and    "
},
{
  "id": "example-inverse_of_arithmetics",
  "level": "2",
  "url": "sec-inverses.html#example-inverse_of_arithmetics",
  "type": "Example",
  "number": "5.4.6",
  "title": "",
  "body": " In the language of , the functions \"add \" and \"subtract \" are a pair of inverse functions   Similarly, the functions \"multiply by \" and \"divide by \" are a pair of inverse functions   "
},
{
  "id": "example-inverse_of_composition",
  "level": "2",
  "url": "sec-inverses.html#example-inverse_of_composition",
  "type": "Example",
  "number": "5.4.7",
  "title": "",
  "body": " In general, a linear function is invertible if . To evaluate at the real number , we perform the following operations   Multiply by ,    Add to .   This allows us to decompose as the function \"add \" composed with the function \"multiply by \" Since each function is invertible, we can invert by performing the inverse operations in reverse order, like peeling back the layers of an onion.  Write for the result of applying to . We would invert (or \"undo\") the operation of applying to by performing the operations   Subtract from     Divide by ( Important: This is why we required !)   Note this is equivalent to solving the equation for in terms of   In the language of , the inverse of is the composition   Finally, we can check these are in fact inverses of one another by checking the two compositions explicitly:          "
},
{
  "id": "formula-inverse_of_composition",
  "level": "2",
  "url": "sec-inverses.html#formula-inverse_of_composition",
  "type": "Formula",
  "number": "5.4.8",
  "title": "",
  "body": "  Assume and are invertible functions. If the composition is well-defined, then is invertible and    "
},
{
  "id": "example-parabola_not_invertible",
  "level": "2",
  "url": "sec-inverses.html#example-parabola_not_invertible",
  "type": "Example",
  "number": "5.4.9",
  "title": "",
  "body": " Consider the quadratic function defined by . This function is not invertible .  To see why, we must observe that if an inverse function exists, then by , it must have the form and for every positive number , we must assign a single number such that   However, there are always two such values: a positive number, , and its negative, . This means we must choose one of these two values to be . Unfortunately, both decisions fail to produce an inverse for .  If we decide that is the positive number such that , then   On the other hand, if we decide that is the negative number such that , then Fortunately, these two problems suggest simple solutions.  In the first case, we simply exclude the negative numbers from the domain of . This operation is called restriction   Function  Restriction  and produces a new function defined by . This function becomes invertible and its inverse is the principle square root function   Function  Square Root   defined by . For every non-negative number ,          In the second case, we restrict the domain of to the negative numbers. This produces a new function defined by . The function is invertible and its inverse is the function defined by . For every non-negative real number ,          "
},
{
  "id": "exercises-inverses-2",
  "level": "2",
  "url": "sec-inverses.html#exercises-inverses-2",
  "type": "Exercise",
  "number": "5.4.4.1",
  "title": "",
  "body": "   .   "
},
{
  "id": "exercises-inverses-3",
  "level": "2",
  "url": "sec-inverses.html#exercises-inverses-3",
  "type": "Exercise",
  "number": "5.4.4.2",
  "title": "",
  "body": "   .   "
},
{
  "id": "exercises-inverses-4",
  "level": "2",
  "url": "sec-inverses.html#exercises-inverses-4",
  "type": "Exercise",
  "number": "5.4.4.3",
  "title": "",
  "body": "   .   "
},
{
  "id": "exercises-inverses-5",
  "level": "2",
  "url": "sec-inverses.html#exercises-inverses-5",
  "type": "Exercise",
  "number": "5.4.4.4",
  "title": "",
  "body": "   .   "
},
{
  "id": "sec-graphing_inverse_functions",
  "level": "1",
  "url": "sec-graphing_inverse_functions.html",
  "type": "Section",
  "number": "5.5",
  "title": "Graphing Inverse Functions",
  "body": " Graphing Inverse Functions   A Little Symmetry  Assume and is a function with inverse . In order to visualize the inverse of a function, it is helpful to recall from that the graph of is the set of points in the Cartesian plane.  Since we have been conditioned by training to think about the input to a function being named and the output of a function being named , we opt to write instead of . This distinction is meaningless in practice, but prompts us to think about the input to as the output of .  We made these observations more precise in , which asserts that every can be written in the form for some  . This allows us to describe the graph of as the set of points Note that we started by describing the points on the graph of in terms of and ended by describing the points on the graph of in terms of . This description tells us that we can obtain the graph of from the graph of by interchanging the - and -coordinates.  Using the , we can exploit this relationship to describe symmetry between the graph of and the graph of as follows. Each corresponds to a point on the graph of and a point on the graph of . The midpoint of the line that connects these two points has coordinates Since the - and -coordinates are the same, the midpoint lies on the line . This says that if we were to plot and together, the image would have symmetry about the line . This allows us to conclude the following.    The graph of is obtained by reflecting the graph of across the line .      The Horizontal Line Test  The importance of is that it provides a geometric condition for testing whether a function is invertible.    Assume . A function is invertible if and only if the graph represents a function.    We can improve significantly with a few key observations. Recall that we can test whether a graph represents a function using . The graph of the vertical line , where is a constant, is the set of points Reflecting this graph across the line interchanges the two coordinates, so we can express the resulting graph as the set As the -coordinate is fixed and the -coordinate is allowed to vary, we can recognize this as the horizontal line . This provides a geometric condition for invertibility that depends only on the graph of the original function .   The Horizontal Line Test   Assume . The function is invertible if and only if every horizontal line intersects the graph of in at most one point.     Consider the graph of the function defined by . When we observed that for every positive number , there are two -values that square to , we were observing that every horizontal line intersects the parabola in two places.   The two points of intersection between the parabola and a horizontal line   The parabola y = x^2 with a horizontal dashed line meeting it in two points.   The graph shows the blue parabola on a grid with from to and from to . A horizontal dashed line at meets the parabola at the two points and . Dashed vertical segments run from these two points down to the -axis, where the points are labeled and . The vertex at the origin is also marked and labeled .        f(x)=x^2         x    -x    (0,0)        When we restrict the domain to the set , we fix this problem by removing the left half of the parabola. This makes the function invertible with inverse the principal square root function.   Removing the left-hand side of the parabola    The restriction of to    The right half of the parabola y = x^2 with a horizontal dashed line meeting it once.   The graph shows only the part of the blue parabola with , on a grid with from to and from to . The curve starts at the origin, which is marked and labeled , and rises to the right. A horizontal dashed line at meets the curve at one point, , and a dashed vertical segment joins this point to the -axis at .        f(x)=x^2        (0,0)         The principal square root function   The principal square root curve with a vertical dashed line meeting it once.   The graph shows the blue curve on a grid with from to and from to . The curve starts at the origin, which is marked and labeled , and rises to the right, becoming flatter as increases. A vertical dashed line at meets the curve at one point, , and a dashed horizontal segment joins this point to the -axis at . The point on the -axis is also marked.        f(x)=sqrt(x)        (0,0)          On the other hand, we could also remove the right-hand side of the parabola. This creates another invertible function. The inverse of this function is the reflection of the principal square root across the -axis.   Removing the right-hand side of the parabola    The restriction of to .   The left half of the parabola y = x^2 with a horizontal dashed line meeting it once.   The graph shows only the part of the blue parabola with , on a grid with from to and from to . The curve ends at the origin, which is marked and labeled , and rises to the left. A horizontal dashed line at meets the curve at one point, , and a dashed vertical segment joins this point to the -axis at .        f(x)=x^2        (0,0)         The inverse of the restriction.   The reflection of the principal square root curve across the x-axis with a vertical dashed line meeting it once.   The graph shows the blue curve on a grid with from to and from to . The curve starts at the origin, which is marked and labeled , and falls to the right, becoming flatter as increases. A vertical dashed line at meets the curve at one point, , and a dashed horizontal segment joins this point to the -axis at . The point on the -axis is also marked.        f(x)=-sqrt(x)        (0,0)             Root Functions  A useful consequence of is that we may define functions with rational exponents.   Odd Root Function   Assume is an odd, positive integer and is the function defined by . The root function   Function  Root  Odd   given by is defined to be the inverse of .     Even Root Function   Assume is an even, positive integer and is the function defined by . The root function   Function  Root  Even   given by is defined to be the inverse of .       For each function below, graph the inverse.      .       .       .       .     "
},
{
  "id": "thm-graph_of_inverse",
  "level": "2",
  "url": "sec-graphing_inverse_functions.html#thm-graph_of_inverse",
  "type": "Theorem",
  "number": "5.5.1",
  "title": "",
  "body": "  The graph of is obtained by reflecting the graph of across the line .   "
},
{
  "id": "thm-invertible_iff_function",
  "level": "2",
  "url": "sec-graphing_inverse_functions.html#thm-invertible_iff_function",
  "type": "Theorem",
  "number": "5.5.2",
  "title": "",
  "body": "  Assume . A function is invertible if and only if the graph represents a function.   "
},
{
  "id": "thm-horizontal_line_test",
  "level": "2",
  "url": "sec-graphing_inverse_functions.html#thm-horizontal_line_test",
  "type": "Theorem",
  "number": "5.5.3",
  "title": "The Horizontal Line Test.",
  "body": " The Horizontal Line Test   Assume . The function is invertible if and only if every horizontal line intersects the graph of in at most one point.   "
},
{
  "id": "subsec-horizontal_line_test-6",
  "level": "2",
  "url": "sec-graphing_inverse_functions.html#subsec-horizontal_line_test-6",
  "type": "Example",
  "number": "5.5.4",
  "title": "",
  "body": " Consider the graph of the function defined by . When we observed that for every positive number , there are two -values that square to , we were observing that every horizontal line intersects the parabola in two places.   The two points of intersection between the parabola and a horizontal line   The parabola y = x^2 with a horizontal dashed line meeting it in two points.   The graph shows the blue parabola on a grid with from to and from to . A horizontal dashed line at meets the parabola at the two points and . Dashed vertical segments run from these two points down to the -axis, where the points are labeled and . The vertex at the origin is also marked and labeled .        f(x)=x^2         x    -x    (0,0)        When we restrict the domain to the set , we fix this problem by removing the left half of the parabola. This makes the function invertible with inverse the principal square root function.   Removing the left-hand side of the parabola    The restriction of to    The right half of the parabola y = x^2 with a horizontal dashed line meeting it once.   The graph shows only the part of the blue parabola with , on a grid with from to and from to . The curve starts at the origin, which is marked and labeled , and rises to the right. A horizontal dashed line at meets the curve at one point, , and a dashed vertical segment joins this point to the -axis at .        f(x)=x^2        (0,0)         The principal square root function   The principal square root curve with a vertical dashed line meeting it once.   The graph shows the blue curve on a grid with from to and from to . The curve starts at the origin, which is marked and labeled , and rises to the right, becoming flatter as increases. A vertical dashed line at meets the curve at one point, , and a dashed horizontal segment joins this point to the -axis at . The point on the -axis is also marked.        f(x)=sqrt(x)        (0,0)          On the other hand, we could also remove the right-hand side of the parabola. This creates another invertible function. The inverse of this function is the reflection of the principal square root across the -axis.   Removing the right-hand side of the parabola    The restriction of to .   The left half of the parabola y = x^2 with a horizontal dashed line meeting it once.   The graph shows only the part of the blue parabola with , on a grid with from to and from to . The curve ends at the origin, which is marked and labeled , and rises to the left. A horizontal dashed line at meets the curve at one point, , and a dashed vertical segment joins this point to the -axis at .        f(x)=x^2        (0,0)         The inverse of the restriction.   The reflection of the principal square root curve across the x-axis with a vertical dashed line meeting it once.   The graph shows the blue curve on a grid with from to and from to . The curve starts at the origin, which is marked and labeled , and falls to the right, becoming flatter as increases. A vertical dashed line at meets the curve at one point, , and a dashed horizontal segment joins this point to the -axis at . The point on the -axis is also marked.        f(x)=-sqrt(x)        (0,0)          "
},
{
  "id": "def-odd_root_functions",
  "level": "2",
  "url": "sec-graphing_inverse_functions.html#def-odd_root_functions",
  "type": "Definition",
  "number": "5.5.8",
  "title": "Odd Root Function.",
  "body": " Odd Root Function   Assume is an odd, positive integer and is the function defined by . The root function   Function  Root  Odd   given by is defined to be the inverse of .   "
},
{
  "id": "def-even_root_functions",
  "level": "2",
  "url": "sec-graphing_inverse_functions.html#def-even_root_functions",
  "type": "Definition",
  "number": "5.5.9",
  "title": "Even Root Function.",
  "body": " Even Root Function   Assume is an even, positive integer and is the function defined by . The root function   Function  Root  Even   given by is defined to be the inverse of .   "
},
{
  "id": "exercises-graphing_inverse_functions-2",
  "level": "2",
  "url": "sec-graphing_inverse_functions.html#exercises-graphing_inverse_functions-2",
  "type": "Exercise",
  "number": "5.5.4.1",
  "title": "",
  "body": "   .   "
},
{
  "id": "exercises-graphing_inverse_functions-3",
  "level": "2",
  "url": "sec-graphing_inverse_functions.html#exercises-graphing_inverse_functions-3",
  "type": "Exercise",
  "number": "5.5.4.2",
  "title": "",
  "body": "   .   "
},
{
  "id": "exercises-graphing_inverse_functions-4",
  "level": "2",
  "url": "sec-graphing_inverse_functions.html#exercises-graphing_inverse_functions-4",
  "type": "Exercise",
  "number": "5.5.4.3",
  "title": "",
  "body": "   .   "
},
{
  "id": "exercises-graphing_inverse_functions-5",
  "level": "2",
  "url": "sec-graphing_inverse_functions.html#exercises-graphing_inverse_functions-5",
  "type": "Exercise",
  "number": "5.5.4.4",
  "title": "",
  "body": "   .   "
},
{
  "id": "sec-piecewise",
  "level": "1",
  "url": "sec-piecewise.html",
  "type": "Section",
  "number": "5.6",
  "title": "Piecewise Defined Functions",
  "body": " Piecewise Defined Functions   Defining and Graphing Piecewise Functions  A powerful method for constructing new functions from existing functions is to \"glue\" two or more functions together.   Piecewise Defined Function   Let be a positive integer. Assume are pairwise disjoint sets, meaning whenever , and let . Suppose are functions. The function defined by is called a piecewise defined function .  Function  Piecewise Defined        Write the absolute value function as a piecewise defined function.    If is a real number, then If is a real number, then Therefore       Graph the piecewise defined function      The graph of   A piecewise graph made of a rising line for x at most 0 and a rising parabola branch for x greater than 0.   The graph shows the blue graph of on a coordinate grid from to on both axes. For the graph is the line , which rises from left to right and ends at the point , marked with a closed dot. For the graph is the right half of the parabola , which starts at , marked with an open circle, and rises more and more steeply to the right.        f1(x)=x+2  f2(x)=x^2+3               Find the inverse of the function in and graph it.    Since the functions and are invertible, we simply need to find their inverses and glue them together.   The inverse of is defined by .    The inverse of is defined by .   Therefore is defined by the formula    The graph of   A piecewise graph made of a rising line for x at most 2 and a square root curve starting at x = 3.   The graph shows the blue graph of on a coordinate grid from to on both axes. For the graph is the line , which rises from left to right and ends at the point , marked with a closed dot. For the graph is the curve , which starts at , marked with an open circle, and rises to the right, becoming flatter as increases. There is no part of the graph for between 2 and 3.        g1(x)=x-2  g2(x)=sqrt(x-3)                 Use the piecewise function to answer the following questions.     What is the domain of       What is the range of      Evaluate the following             Graph the function      "
},
{
  "id": "def-piecewise",
  "level": "2",
  "url": "sec-piecewise.html#def-piecewise",
  "type": "Definition",
  "number": "5.6.1",
  "title": "Piecewise Defined Function.",
  "body": " Piecewise Defined Function   Let be a positive integer. Assume are pairwise disjoint sets, meaning whenever , and let . Suppose are functions. The function defined by is called a piecewise defined function .  Function  Piecewise Defined     "
},
{
  "id": "subsec-defining_and_graphing_piecewise_functions-4",
  "level": "2",
  "url": "sec-piecewise.html#subsec-defining_and_graphing_piecewise_functions-4",
  "type": "Example",
  "number": "5.6.2",
  "title": "",
  "body": "  Write the absolute value function as a piecewise defined function.    If is a real number, then If is a real number, then Therefore    "
},
{
  "id": "eg-piecewise_invertible",
  "level": "2",
  "url": "sec-piecewise.html#eg-piecewise_invertible",
  "type": "Example",
  "number": "5.6.3",
  "title": "",
  "body": "  Graph the piecewise defined function      The graph of   A piecewise graph made of a rising line for x at most 0 and a rising parabola branch for x greater than 0.   The graph shows the blue graph of on a coordinate grid from to on both axes. For the graph is the line , which rises from left to right and ends at the point , marked with a closed dot. For the graph is the right half of the parabola , which starts at , marked with an open circle, and rises more and more steeply to the right.        f1(x)=x+2  f2(x)=x^2+3            "
},
{
  "id": "subsec-defining_and_graphing_piecewise_functions-6",
  "level": "2",
  "url": "sec-piecewise.html#subsec-defining_and_graphing_piecewise_functions-6",
  "type": "Example",
  "number": "5.6.5",
  "title": "",
  "body": "  Find the inverse of the function in and graph it.    Since the functions and are invertible, we simply need to find their inverses and glue them together.   The inverse of is defined by .    The inverse of is defined by .   Therefore is defined by the formula    The graph of   A piecewise graph made of a rising line for x at most 2 and a square root curve starting at x = 3.   The graph shows the blue graph of on a coordinate grid from to on both axes. For the graph is the line , which rises from left to right and ends at the point , marked with a closed dot. For the graph is the curve , which starts at , marked with an open circle, and rises to the right, becoming flatter as increases. There is no part of the graph for between 2 and 3.        g1(x)=x-2  g2(x)=sqrt(x-3)            "
},
{
  "id": "exercises-piecewise-1",
  "level": "2",
  "url": "sec-piecewise.html#exercises-piecewise-1",
  "type": "Exercise",
  "number": "5.6.2.1",
  "title": "",
  "body": "  Use the piecewise function to answer the following questions.     What is the domain of       What is the range of      Evaluate the following          "
},
{
  "id": "exercises-piecewise-2",
  "level": "2",
  "url": "sec-piecewise.html#exercises-piecewise-2",
  "type": "Exercise",
  "number": "5.6.2.2",
  "title": "",
  "body": "  Graph the function    "
},
{
  "id": "sec-exponentials",
  "level": "1",
  "url": "sec-exponentials.html",
  "type": "Section",
  "number": "6.1",
  "title": "The Exponential Function",
  "body": " The Exponential Function   So far, all of the functions we have encountered are either polynomials or can be constructed from polynomial equations using algebraic operations. A transcendental function   Function  Transcendental  is any function that cannot be constructed in this manner. While it is certainly odd to discuss functions that cannot be constructed by algebraic means in a course on algebra, many calculus courses expect students to already be familiar with these functions. We focus solely on the algebraic properties of these functions.    Properties of the Exponential Function  We start with the definition of a constant. Much like the number , this number cannot be constructed using algebraic methods. Indeed, the proper definition requires calculus, so we provide only a numerical approximation.   Euler's Number    Euler's number   Euler's Number  is the constant .   Euler's number      This constant is essential to the definition of the exponential function.   The Exponential Function   The exponential function   Function  Exponential   is defined by .    We can think about the value of the exponential function at a positive real number as the result of multiplying copies of the number : This definition extends to all real numbers by defining   An interesting consequence of these definitions is that the exponential function transforms addition of the input into multiplication of the output and subtraction of the input into division of the output. For addition of the input, we take advantage of the fact that multiplication is associative to write   For subtraction of the inverse, we note that , so   These two properties also provide a convenient observation about multiplication of the input. Recall that the product of two numbers is simply a notational convenience. Depending on your needs, the product can be regarded as either adding together copies of the number or copies of the number : If we take first interpretation of , then we can apply the formula for the sum of inputs times to get Similarly, if we take the second interpretation of , then we can apply the formula for the sum of inputs times to get    Properties of Exponential Functions   Assume and are real numbers.                            The Graph of the Exponential Function  The graph of the exponential function is provided below.   The graph of   The graph of the exponential function, which rises from left to right and passes through the marked point (0, 1).   The graph of is drawn on a grid with from to and from to .  The curve lies above the -axis everywhere and comes very close to it on the left.  It crosses the -axis at the marked and labelled point and then rises increasingly steeply, leaving the top of the grid between and .     f(x)=exp(x)       (0,1)           Use the to rewrite each equation so there is only one exponential term.                          Match each function with its graph.                     A rising exponential curve that crosses the y-axis below the marked point (0, 1).   The curve lies above the -axis and comes very close to it on the left.  It rises from left to right, crossing the -axis below the marked and labelled point , and reaches a height of at .  It leaves the top of the grid between and .     f(x)=exp(x-2)       (0,1)        A rising exponential curve that crosses the y-axis above the marked point (0, 1).   The curve lies above the -axis and comes very close to it on the left.  It rises from left to right and crosses the -axis above the marked and labelled point .  It leaves the top of the grid before .     f(x)=2*exp(x)       (0,1)          A falling exponential curve that passes through the marked point (0, 1).   The curve falls from left to right, passing through the marked and labelled point on the -axis.  On the left it rises out of the top of the grid between and , and on the right it lies above the -axis and comes very close to it.     f(x)=exp(-x)       (0,1)        A gently rising exponential curve that passes through the marked point (0, 1).   The curve rises from left to right, passing through the marked and labelled point on the -axis.  It lies above the -axis and comes close to it on the left, and it leaves the top of the grid between and .     f(x)=exp(x\/2)       (0,1)            "
},
{
  "id": "sec-exponentials-2-1",
  "level": "2",
  "url": "sec-exponentials.html#sec-exponentials-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "transcendental function "
},
{
  "id": "def-euler_constant",
  "level": "2",
  "url": "sec-exponentials.html#def-euler_constant",
  "type": "Definition",
  "number": "6.1.1",
  "title": "Euler’s Number.",
  "body": " Euler's Number    Euler's number   Euler's Number  is the constant .   Euler's number     "
},
{
  "id": "def-natural_exponential",
  "level": "2",
  "url": "sec-exponentials.html#def-natural_exponential",
  "type": "Definition",
  "number": "6.1.2",
  "title": "The Exponential Function.",
  "body": " The Exponential Function   The exponential function   Function  Exponential   is defined by .   "
},
{
  "id": "thm-properties_exp",
  "level": "2",
  "url": "sec-exponentials.html#thm-properties_exp",
  "type": "Theorem",
  "number": "6.1.3",
  "title": "Properties of Exponential Functions.",
  "body": " Properties of Exponential Functions   Assume and are real numbers.                         "
},
{
  "id": "fig-graph_of_exp",
  "level": "2",
  "url": "sec-exponentials.html#fig-graph_of_exp",
  "type": "Figure",
  "number": "6.1.4",
  "title": "",
  "body": " The graph of   The graph of the exponential function, which rises from left to right and passes through the marked point (0, 1).   The graph of is drawn on a grid with from to and from to .  The curve lies above the -axis everywhere and comes very close to it on the left.  It crosses the -axis at the marked and labelled point and then rises increasingly steeply, leaving the top of the grid between and .     f(x)=exp(x)       (0,1)       "
},
{
  "id": "exercises-exponentials-2",
  "level": "2",
  "url": "sec-exponentials.html#exercises-exponentials-2",
  "type": "Exercise",
  "number": "6.1.3.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-exponentials-3",
  "level": "2",
  "url": "sec-exponentials.html#exercises-exponentials-3",
  "type": "Exercise",
  "number": "6.1.3.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-exponentials-4",
  "level": "2",
  "url": "sec-exponentials.html#exercises-exponentials-4",
  "type": "Exercise",
  "number": "6.1.3.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-exponentials-5",
  "level": "2",
  "url": "sec-exponentials.html#exercises-exponentials-5",
  "type": "Exercise",
  "number": "6.1.3.4",
  "title": "",
  "body": "  Match each function with its graph.                     A rising exponential curve that crosses the y-axis below the marked point (0, 1).   The curve lies above the -axis and comes very close to it on the left.  It rises from left to right, crossing the -axis below the marked and labelled point , and reaches a height of at .  It leaves the top of the grid between and .     f(x)=exp(x-2)       (0,1)        A rising exponential curve that crosses the y-axis above the marked point (0, 1).   The curve lies above the -axis and comes very close to it on the left.  It rises from left to right and crosses the -axis above the marked and labelled point .  It leaves the top of the grid before .     f(x)=2*exp(x)       (0,1)          A falling exponential curve that passes through the marked point (0, 1).   The curve falls from left to right, passing through the marked and labelled point on the -axis.  On the left it rises out of the top of the grid between and , and on the right it lies above the -axis and comes very close to it.     f(x)=exp(-x)       (0,1)        A gently rising exponential curve that passes through the marked point (0, 1).   The curve rises from left to right, passing through the marked and labelled point on the -axis.  It lies above the -axis and comes close to it on the left, and it leaves the top of the grid between and .     f(x)=exp(x\/2)       (0,1)          "
},
{
  "id": "sec-logarithms",
  "level": "1",
  "url": "sec-logarithms.html",
  "type": "Section",
  "number": "6.2",
  "title": "The Natural Logarithm",
  "body": " The Natural Logarithm   Looking at the graph of , it appears to satisfy .   The horizontal line test for   The graph of the exponential function crossed by a horizontal dashed line at height 3.   The graph of is drawn on a grid with from to and from to , together with a dashed horizontal line at that spans the grid.  The curve rises from left to right and meets the dashed line at exactly one point, which is marked with a dot, between and .     f(x)=exp(x)             We can verify this algebraically as follows. Suppose the points and lie on the same horizontal line. These points must have the same -coordinates, so implies that and so . That is to say, the two points are the same point and so any horizontal line intersects the graph in at most one point. This tells us the exponential function is invertible.    Properties of the Natural Logarithm   The Natural Logarithm    The natural logarithm    The natural logarithm ,  Function  Logarithm  Natural   , is the inverse of .    As the composition inverse of , the logarithm inherits properties that are very similar to the . To describe these properties algebraically it is helpful to phrase the relationship between the exponential and the logarithm as pairing each real number with a positive real number via   Starting from the property , taking and in allows us to write We should note this algebraic fact fits with our geometric understanding. The graph of passes through the point . Since the graph of is the reflection of the graph of the exponential function across the line , the graph of the natural logarithm passes through the point .  If we introduce another real number, , then we obtain a second positive real number, . The function maps the sum of these numbers to the product of their pairs so the right-hand side of tells us that the logarithm pairs the product of positive real numbers with the sum of their pairs   Similarly, the function maps the difference of these numbers to the ratio of their pairs so the right-hand side of tells us that the logarithm pairs the ratio of positive real numbers with the difference of their pairs   Finally, we make the following observation as a convenience. If is any positive real number and is any real number, then we think of as the product of copies of the number  If we transform the log of the product into the sum of the logs times, then we obtain the expression   We summarize these properties below.   Properties of the Logarithm   Assume and are positive real numbers.                            The Graph of the Natural Logarithm  As the composition inverse, the graph of is obtained by reflecting the graph of across the line .   The graph of    The graph of the natural logarithm, which rises slowly from left to right and passes through the marked point (1, 0).   The graph of is drawn on a grid with both and from to .  The curve lies entirely to the right of the -axis and crosses the -axis at the marked and labelled point .  As approaches from the right, the curve falls steeply and comes very close to the -axis, leaving the bottom of the grid.  For larger the curve continues to rise but increasingly slowly, reaching a height between and at .     f(x)=log(x)       (1,0)          Solving Equations with Transcendental Functions  Sometimes, equations arise that involve the exponential function or the natural logarithm. The general tactic for solving equations of this type is to combine the exponentials or logarithms using and , then use the relation as appropriate, to obtain an equation without exponentials or logarithms.    Solve the equation for .    Use the to rewrite Therefore there are two solutions to this equation: and .  We can check is a solution by substituting for on the left-hand side to get then on the right-hand side to get and observe they are the same.  Similarly, we can check is a solution by substituting for on the left-hand side to get then on the right-hand side to get and observe they are the same.      Solve the equation for .    Use the to rewrite The two possible solutions are and . The solution is extraneous because is undefined. Therefore the only solution is .  We can verify this is a solution by substituting for to see        Solving Equations with Exponential Functions   Use the properties of the exponential function and the natural logarithm to solve the following equations for .                          Solving Equations with Logarithms   Use the properties of the natural logarithm and the exponential function to solve the following equations for .                          "
},
{
  "id": "fig-horizontal_line_test_exp",
  "level": "2",
  "url": "sec-logarithms.html#fig-horizontal_line_test_exp",
  "type": "Figure",
  "number": "6.2.1",
  "title": "",
  "body": " The horizontal line test for   The graph of the exponential function crossed by a horizontal dashed line at height 3.   The graph of is drawn on a grid with from to and from to , together with a dashed horizontal line at that spans the grid.  The curve rises from left to right and meets the dashed line at exactly one point, which is marked with a dot, between and .     f(x)=exp(x)            "
},
{
  "id": "subsec-properties_of_the_natural_logarithm-2",
  "level": "2",
  "url": "sec-logarithms.html#subsec-properties_of_the_natural_logarithm-2",
  "type": "Definition",
  "number": "6.2.2",
  "title": "The Natural Logarithm.",
  "body": " The Natural Logarithm    The natural logarithm    The natural logarithm ,  Function  Logarithm  Natural   , is the inverse of .   "
},
{
  "id": "thm-properties_log",
  "level": "2",
  "url": "sec-logarithms.html#thm-properties_log",
  "type": "Theorem",
  "number": "6.2.3",
  "title": "Properties of the Logarithm.",
  "body": " Properties of the Logarithm   Assume and are positive real numbers.                         "
},
{
  "id": "fig-graph_log",
  "level": "2",
  "url": "sec-logarithms.html#fig-graph_log",
  "type": "Figure",
  "number": "6.2.4",
  "title": "",
  "body": " The graph of    The graph of the natural logarithm, which rises slowly from left to right and passes through the marked point (1, 0).   The graph of is drawn on a grid with both and from to .  The curve lies entirely to the right of the -axis and crosses the -axis at the marked and labelled point .  As approaches from the right, the curve falls steeply and comes very close to the -axis, leaving the bottom of the grid.  For larger the curve continues to rise but increasingly slowly, reaching a height between and at .     f(x)=log(x)       (1,0)       "
},
{
  "id": "subsec-solving_equations_with_transcendental_functions-3",
  "level": "2",
  "url": "sec-logarithms.html#subsec-solving_equations_with_transcendental_functions-3",
  "type": "Example",
  "number": "6.2.5",
  "title": "",
  "body": "  Solve the equation for .    Use the to rewrite Therefore there are two solutions to this equation: and .  We can check is a solution by substituting for on the left-hand side to get then on the right-hand side to get and observe they are the same.  Similarly, we can check is a solution by substituting for on the left-hand side to get then on the right-hand side to get and observe they are the same.   "
},
{
  "id": "subsec-solving_equations_with_transcendental_functions-4",
  "level": "2",
  "url": "sec-logarithms.html#subsec-solving_equations_with_transcendental_functions-4",
  "type": "Example",
  "number": "6.2.6",
  "title": "",
  "body": "  Solve the equation for .    Use the to rewrite The two possible solutions are and . The solution is extraneous because is undefined. Therefore the only solution is .  We can verify this is a solution by substituting for to see    "
},
{
  "id": "exercises-logarithms-1-3",
  "level": "2",
  "url": "sec-logarithms.html#exercises-logarithms-1-3",
  "type": "Exercise",
  "number": "6.2.4.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-logarithms-1-4",
  "level": "2",
  "url": "sec-logarithms.html#exercises-logarithms-1-4",
  "type": "Exercise",
  "number": "6.2.4.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-logarithms-1-5",
  "level": "2",
  "url": "sec-logarithms.html#exercises-logarithms-1-5",
  "type": "Exercise",
  "number": "6.2.4.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-logarithms-2-3",
  "level": "2",
  "url": "sec-logarithms.html#exercises-logarithms-2-3",
  "type": "Exercise",
  "number": "6.2.4.4",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-logarithms-2-4",
  "level": "2",
  "url": "sec-logarithms.html#exercises-logarithms-2-4",
  "type": "Exercise",
  "number": "6.2.4.5",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-logarithms-2-5",
  "level": "2",
  "url": "sec-logarithms.html#exercises-logarithms-2-5",
  "type": "Exercise",
  "number": "6.2.4.6",
  "title": "",
  "body": "      "
},
{
  "id": "sec-other_exponentials",
  "level": "1",
  "url": "sec-other_exponentials.html",
  "type": "Section",
  "number": "6.3",
  "title": "Other Exponential Functions",
  "body": " Other Exponential Functions   The number is chosen for the exponential function specifically because it has nice analytic properties, which are the domain of calculus. Since these properties are beyond the scope of an algebra course, we focus only on the algebraic similarities between exponential functions with different bases.    Changing the Base of the Exponential  When we defined the exponential function , there was nothing algebraically interesting about using the number . We could just as well have chosen any other positive integer  we exclude simply because the constant function is rather boring. Had we chosen a different positive integer, we would have started from the following definition.    Assume is a fixed positive real number. The exponential function with base  Function  Exponential  is defined by .   Exponential function with base  The number is called the base   Function  Exponential  Base  of the exponential function.    At this point, you might be trying to reconcile in your mind how there could be more than one. The answer, thankfully, is there really is not a second exponential function. Since the natural logarithm is defined for all positive real numbers, we can rewrite so that with a little algebraic gymnastics,   To understand the function in general, we need to consider two cases. When , and so is simply a of , which we can see in    The graphs of the exponential functions with base , , , , , , and   Seven exponential curves with bases 2 through 7 that rise through the point (0, 1).   Seven curves are drawn on a grid with from to and from to , and a legend to the right of the grid matches the colours to (red), (orange), (yellow), (green), (blue), (light blue), and (violet).  Every curve rises from left to right, lies above the -axis, comes very close to it on the left, and passes through the marked and labelled point .  For positive , a curve with a larger base rises more steeply and leaves the top of the grid sooner, with the curve for leaving last.  For negative , a curve with a larger base lies closer to the -axis.     f0(x)=2^x  f1(x)=exp(x)  f2(x)=3^x  f3(x)=4^x  f4(x)=5^x  f5(x)=6^x  f6(x)=7^x      x  y          (0,1)    2^x  e^x  3^x  4^x  5^x  6^x  7^x        When , and so is obtained from by a and a of .   The graphs of the exponential functions with base , , , , , , and   Seven exponential curves with bases 1\/2 through 1\/7 that fall through the point (0, 1).   Seven curves are drawn on a grid with from to and from to , and a legend to the right of the grid matches the colours to the functions with bases (red), (orange), (yellow), (green), (blue), (light blue), and (violet).  Every curve falls from left to right, lies above the -axis, comes very close to it on the right, and passes through the marked and labelled point .  For negative , a curve with a smaller base rises more steeply and leaves the top of the grid sooner, with the curve for base leaving last.  For positive , a curve with a smaller base lies closer to the -axis.     f0(x)=(1\/2)^x  f1(x)=exp(-x)  f2(x)=(1\/3)^x  f3(x)=(1\/4)^x  f4(x)=(1\/5)^x  f5(x)=(1\/6)^x  f6(x)=(1\/7)^x      x  y          (0,1)    \\left(\\frac{1}{2}\\right)^x  \\left(\\frac{1}{e}\\right)^x  \\left(\\frac{1}{3}\\right)^x  \\left(\\frac{1}{4}\\right)^x  \\left(\\frac{1}{5}\\right)^x  \\left(\\frac{1}{6}\\right)^x  \\left(\\frac{1}{7}\\right)^x          Properties of Exponential Functions  Unsurprisingly, all of the same properties enjoyed by are also enjoyed by .   We can use these properties to compare the effect of choosing a different base by measuring the relative change .    Let be a function that is defined on the interval . The relative change   Function  Relative Change  of on the interval is     Since the exponential functions are defined for all real numbers, we can consider any interval of unit length by taking a number as the left endpoint and as the right endpoint. Over this interval, the relative change is     Assume is a positive number. The number is called the growth rate   Function  Exponential  Growth Rate  of if or the decay rate   Function  Exponential  Decay Rate  of if .   When , we say the function models exponential growth   Function  Exponential  Growth  and we call the number the growth factor .  Function  Exponential  Growth Factor      When , we say the function models exponential decay   Function  Exponential  Decay  and we call the number the decay factor .  Function  Exponential  Decay Factor            Use the properties of exponential functions to rewrite each equation so there is only one exponential term.                          Match each function with its graph.                     A rising exponential curve that crosses the y-axis below the marked point (0, 1).   The curve lies above the -axis and comes very close to it on the left.  It rises from left to right, crossing the -axis below the marked and labelled point , and reaches a height of at .  It leaves the top of the grid between and .     f(x)=2^(x-2)       (0,1)        A steeply rising exponential curve that crosses the y-axis above the marked point (0, 1).   The curve lies above the -axis and comes very close to it on the left.  It rises from left to right and crosses the -axis above the marked and labelled point .  It leaves the top of the grid between and .     f(x)=3*5^x       (0,1)          A falling exponential curve that passes through the marked point (0, 1).   The curve falls from left to right, passing through the marked and labelled point on the -axis.  On the left it rises out of the top of the grid between and , and on the right it lies above the -axis and comes very close to it.     f(x)=2^(-x)       (0,1)        A rising exponential curve that passes through the marked point (0, 1).   The curve rises from left to right, passing through the marked and labelled point on the -axis.  It lies above the -axis and comes very close to it on the left, reaches a height of at , and leaves the top of the grid between and .     f(x)=4^(x\/2)       (0,1)            "
},
{
  "id": "def-exponential_function",
  "level": "2",
  "url": "sec-other_exponentials.html#def-exponential_function",
  "type": "Definition",
  "number": "6.3.1",
  "title": "",
  "body": "  Assume is a fixed positive real number. The exponential function with base  Function  Exponential  is defined by .   Exponential function with base  The number is called the base   Function  Exponential  Base  of the exponential function.   "
},
{
  "id": "fig-exponential_growth",
  "level": "2",
  "url": "sec-other_exponentials.html#fig-exponential_growth",
  "type": "Figure",
  "number": "6.3.2",
  "title": "",
  "body": " The graphs of the exponential functions with base , , , , , , and   Seven exponential curves with bases 2 through 7 that rise through the point (0, 1).   Seven curves are drawn on a grid with from to and from to , and a legend to the right of the grid matches the colours to (red), (orange), (yellow), (green), (blue), (light blue), and (violet).  Every curve rises from left to right, lies above the -axis, comes very close to it on the left, and passes through the marked and labelled point .  For positive , a curve with a larger base rises more steeply and leaves the top of the grid sooner, with the curve for leaving last.  For negative , a curve with a larger base lies closer to the -axis.     f0(x)=2^x  f1(x)=exp(x)  f2(x)=3^x  f3(x)=4^x  f4(x)=5^x  f5(x)=6^x  f6(x)=7^x      x  y          (0,1)    2^x  e^x  3^x  4^x  5^x  6^x  7^x       "
},
{
  "id": "fig-exponential_decay",
  "level": "2",
  "url": "sec-other_exponentials.html#fig-exponential_decay",
  "type": "Figure",
  "number": "6.3.3",
  "title": "",
  "body": " The graphs of the exponential functions with base , , , , , , and   Seven exponential curves with bases 1\/2 through 1\/7 that fall through the point (0, 1).   Seven curves are drawn on a grid with from to and from to , and a legend to the right of the grid matches the colours to the functions with bases (red), (orange), (yellow), (green), (blue), (light blue), and (violet).  Every curve falls from left to right, lies above the -axis, comes very close to it on the right, and passes through the marked and labelled point .  For negative , a curve with a smaller base rises more steeply and leaves the top of the grid sooner, with the curve for base leaving last.  For positive , a curve with a smaller base lies closer to the -axis.     f0(x)=(1\/2)^x  f1(x)=exp(-x)  f2(x)=(1\/3)^x  f3(x)=(1\/4)^x  f4(x)=(1\/5)^x  f5(x)=(1\/6)^x  f6(x)=(1\/7)^x      x  y          (0,1)    \\left(\\frac{1}{2}\\right)^x  \\left(\\frac{1}{e}\\right)^x  \\left(\\frac{1}{3}\\right)^x  \\left(\\frac{1}{4}\\right)^x  \\left(\\frac{1}{5}\\right)^x  \\left(\\frac{1}{6}\\right)^x  \\left(\\frac{1}{7}\\right)^x       "
},
{
  "id": "subsec-properties_of_exponential_functions-4",
  "level": "2",
  "url": "sec-other_exponentials.html#subsec-properties_of_exponential_functions-4",
  "type": "Definition",
  "number": "6.3.4",
  "title": "",
  "body": "  Let be a function that is defined on the interval . The relative change   Function  Relative Change  of on the interval is    "
},
{
  "id": "def-exp_unit_relative_change",
  "level": "2",
  "url": "sec-other_exponentials.html#def-exp_unit_relative_change",
  "type": "Definition",
  "number": "6.3.5",
  "title": "",
  "body": "  Assume is a positive number. The number is called the growth rate   Function  Exponential  Growth Rate  of if or the decay rate   Function  Exponential  Decay Rate  of if .   When , we say the function models exponential growth   Function  Exponential  Growth  and we call the number the growth factor .  Function  Exponential  Growth Factor      When , we say the function models exponential decay   Function  Exponential  Decay  and we call the number the decay factor .  Function  Exponential  Decay Factor        "
},
{
  "id": "exercises-other_exponentials-2",
  "level": "2",
  "url": "sec-other_exponentials.html#exercises-other_exponentials-2",
  "type": "Exercise",
  "number": "6.3.3.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-other_exponentials-3",
  "level": "2",
  "url": "sec-other_exponentials.html#exercises-other_exponentials-3",
  "type": "Exercise",
  "number": "6.3.3.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-other_exponentials-4",
  "level": "2",
  "url": "sec-other_exponentials.html#exercises-other_exponentials-4",
  "type": "Exercise",
  "number": "6.3.3.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-other_exponentials-5",
  "level": "2",
  "url": "sec-other_exponentials.html#exercises-other_exponentials-5",
  "type": "Exercise",
  "number": "6.3.3.4",
  "title": "",
  "body": "  Match each function with its graph.                     A rising exponential curve that crosses the y-axis below the marked point (0, 1).   The curve lies above the -axis and comes very close to it on the left.  It rises from left to right, crossing the -axis below the marked and labelled point , and reaches a height of at .  It leaves the top of the grid between and .     f(x)=2^(x-2)       (0,1)        A steeply rising exponential curve that crosses the y-axis above the marked point (0, 1).   The curve lies above the -axis and comes very close to it on the left.  It rises from left to right and crosses the -axis above the marked and labelled point .  It leaves the top of the grid between and .     f(x)=3*5^x       (0,1)          A falling exponential curve that passes through the marked point (0, 1).   The curve falls from left to right, passing through the marked and labelled point on the -axis.  On the left it rises out of the top of the grid between and , and on the right it lies above the -axis and comes very close to it.     f(x)=2^(-x)       (0,1)        A rising exponential curve that passes through the marked point (0, 1).   The curve rises from left to right, passing through the marked and labelled point on the -axis.  It lies above the -axis and comes very close to it on the left, reaches a height of at , and leaves the top of the grid between and .     f(x)=4^(x\/2)       (0,1)          "
},
{
  "id": "sec-other_logarithms",
  "level": "1",
  "url": "sec-other_logarithms.html",
  "type": "Section",
  "number": "6.4",
  "title": "Other Logarithmic Functions",
  "body": " Other Logarithmic Functions   Just as there is essentially only one exponential function, it should come as no surprise that there is essentially only one logarithm. We can regard the exponential function with base as the composition The condition guarantees that and thus we may invert using the division by function By , the inverse of the exponential with base is the function defined by     Changing the Base of the Logarithm   The Logarithm with Base   Assume is a positive real number. The logarithm with base ,  Function  Logarithm  Base  is the function ,   The logarithm with base  defined by   In particular, for every real number and every positive real number ,     Our understanding of the natural logarithm and graph transformations allows us to very quickly visualize the logarithm with base . Just as for exponentials, there are two cases: and . When , and so the graph of is obtained as a vertical scaling of by . We have plotted the logarithm for several bases in .   The graphs of the logarithms with base , , , , , , and   Seven logarithm curves with bases 2 through 7 that rise through the point (1, 0).   Seven curves are drawn on a grid with both and from to , and a legend to the right of the grid matches the colours to (red), (orange), (yellow), (green), (blue), (light blue), and (violet).  Every curve lies to the right of the -axis, rises from left to right, and passes through the marked and labelled point on the -axis.  Each curve falls steeply and comes very close to the -axis as approaches from the right.  For greater than , the curve with the smallest base, , lies highest and the curves flatten as the base increases.  For between and , the curve with the smallest base lies lowest.     f0(x)=log(x)\/log(2)  f1(x)=log(x)  f2(x)=log(x)\/log(3)  f3(x)=log(x)\/log(4)  f4(x)=log(x)\/log(5)  f5(x)=log(x)\/log(6)  f6(x)=log(x)\/log(7)      x  y          (1,0)    \\log_{2}(x)  \\ln(x)  \\log_{3}(x)  \\log_{4}(x)  \\log_{5}(x)  \\log_{6}(x)  \\log_{7}(x)        When , , and so the graph of is obtained by vertically scaling by and reflecting across the -axis. We have plotted the logarithm for several bases in .   The graphs of the logarithms with base , , , , , , and   Seven logarithm curves with bases 1\/2 through 1\/7 that fall through the point (1, 0).   Seven curves are drawn on a grid with both and from to , and a legend to the right of the grid matches the colours to the logarithms with bases (red), (orange), (yellow), (green), (blue), (light blue), and (violet).  Every curve lies to the right of the -axis, falls from left to right, and passes through the marked and labelled point on the -axis.  Each curve rises steeply and comes very close to the -axis as approaches from the right.  For greater than , the curve with base lies lowest and the curves flatten as the base decreases.  For between and , the curve with base lies highest.     f0(x)=-log(x)\/log(2)  f1(x)=-log(x)  f2(x)=-log(x)\/log(3)  f3(x)=-log(x)\/log(4)  f4(x)=-log(x)\/log(5)  f5(x)=-log(x)\/log(6)  f6(x)=-log(x)\/log(7)      x  y          (1,0)    \\log_{\\frac{1}{2}}(x)  \\log_{\\frac{1}{e}}(x)  \\log_{\\frac{1}{3}}(x)  \\log_{\\frac{1}{4}}(x)  \\log_{\\frac{1}{5}}(x)  \\log_{\\frac{1}{6}}(x)  \\log_{\\frac{1}{7}}(x)        Explicitly defining the logarithm with base in terms of the natural logarithm also allows us a simple way to convert between logarithms with different bases. Assume and are both positive numbers. Multiplying both sides of the equation by the number allows us to write We can substitute this for in the definition of the logarithm base to produce It is often convenient to involve only two bases in this expression, so we rewrite    Base Change for Logarithms   Assume and are positive real numbers. For all positive real numbers ,       The logarithm often written  means different things to different people, often depending on the context.   Most mathematicians (and mathematical texts) will write to mean the logarithm with base . This is because mathematicians are primarily interested in the functions and their behaviors, not numbers or numerical data.    Most computer scientists will write to mean the logarithm with base . This is because computer scientists most frequently work with numbers and numerical data expressed in base or binary  the number system used for computational devices. In base , numbers are represented as strings with digits that are either or . For example, in base the string stands for the number     Most scientists and engineers will write to mean the logarithm with base . This is because scientists and engineers most frequently work with numbers and numerical data expressed in the usual base 10 or decimal number system. In contrast to base , the base 10 number system consists of strings of digits that are allowed to be one of , , , , , , , , , or . For example, in base the string stands for          Solving Equations with Exponential Functions   Use the properties of exponentials and the appropriate logarithmic function to solve the following equations for .                          Solving Equations with Logarithms   Use the properties of logarithms and the appropriate exponential function to solve the following equations for .                          "
},
{
  "id": "def-log_base_a",
  "level": "2",
  "url": "sec-other_logarithms.html#def-log_base_a",
  "type": "Definition",
  "number": "6.4.1",
  "title": "The Logarithm with Base <span class=\"process-math\">\\(a\\)<\/span>.",
  "body": " The Logarithm with Base   Assume is a positive real number. The logarithm with base ,  Function  Logarithm  Base  is the function ,   The logarithm with base  defined by   In particular, for every real number and every positive real number ,    "
},
{
  "id": "fig-refl_exponential_growth",
  "level": "2",
  "url": "sec-other_logarithms.html#fig-refl_exponential_growth",
  "type": "Figure",
  "number": "6.4.2",
  "title": "",
  "body": " The graphs of the logarithms with base , , , , , , and   Seven logarithm curves with bases 2 through 7 that rise through the point (1, 0).   Seven curves are drawn on a grid with both and from to , and a legend to the right of the grid matches the colours to (red), (orange), (yellow), (green), (blue), (light blue), and (violet).  Every curve lies to the right of the -axis, rises from left to right, and passes through the marked and labelled point on the -axis.  Each curve falls steeply and comes very close to the -axis as approaches from the right.  For greater than , the curve with the smallest base, , lies highest and the curves flatten as the base increases.  For between and , the curve with the smallest base lies lowest.     f0(x)=log(x)\/log(2)  f1(x)=log(x)  f2(x)=log(x)\/log(3)  f3(x)=log(x)\/log(4)  f4(x)=log(x)\/log(5)  f5(x)=log(x)\/log(6)  f6(x)=log(x)\/log(7)      x  y          (1,0)    \\log_{2}(x)  \\ln(x)  \\log_{3}(x)  \\log_{4}(x)  \\log_{5}(x)  \\log_{6}(x)  \\log_{7}(x)       "
},
{
  "id": "fig-refl_exponential_decay",
  "level": "2",
  "url": "sec-other_logarithms.html#fig-refl_exponential_decay",
  "type": "Figure",
  "number": "6.4.3",
  "title": "",
  "body": " The graphs of the logarithms with base , , , , , , and   Seven logarithm curves with bases 1\/2 through 1\/7 that fall through the point (1, 0).   Seven curves are drawn on a grid with both and from to , and a legend to the right of the grid matches the colours to the logarithms with bases (red), (orange), (yellow), (green), (blue), (light blue), and (violet).  Every curve lies to the right of the -axis, falls from left to right, and passes through the marked and labelled point on the -axis.  Each curve rises steeply and comes very close to the -axis as approaches from the right.  For greater than , the curve with base lies lowest and the curves flatten as the base decreases.  For between and , the curve with base lies highest.     f0(x)=-log(x)\/log(2)  f1(x)=-log(x)  f2(x)=-log(x)\/log(3)  f3(x)=-log(x)\/log(4)  f4(x)=-log(x)\/log(5)  f5(x)=-log(x)\/log(6)  f6(x)=-log(x)\/log(7)      x  y          (1,0)    \\log_{\\frac{1}{2}}(x)  \\log_{\\frac{1}{e}}(x)  \\log_{\\frac{1}{3}}(x)  \\log_{\\frac{1}{4}}(x)  \\log_{\\frac{1}{5}}(x)  \\log_{\\frac{1}{6}}(x)  \\log_{\\frac{1}{7}}(x)       "
},
{
  "id": "formula-base_change",
  "level": "2",
  "url": "sec-other_logarithms.html#formula-base_change",
  "type": "Formula",
  "number": "6.4.4",
  "title": "Base Change for Logarithms.",
  "body": " Base Change for Logarithms   Assume and are positive real numbers. For all positive real numbers ,    "
},
{
  "id": "subsec-changing_the_base_of_the_logarithm-9",
  "level": "2",
  "url": "sec-other_logarithms.html#subsec-changing_the_base_of_the_logarithm-9",
  "type": "Remark",
  "number": "6.4.5",
  "title": "",
  "body": "  The logarithm often written  means different things to different people, often depending on the context.   Most mathematicians (and mathematical texts) will write to mean the logarithm with base . This is because mathematicians are primarily interested in the functions and their behaviors, not numbers or numerical data.    Most computer scientists will write to mean the logarithm with base . This is because computer scientists most frequently work with numbers and numerical data expressed in base or binary  the number system used for computational devices. In base , numbers are represented as strings with digits that are either or . For example, in base the string stands for the number     Most scientists and engineers will write to mean the logarithm with base . This is because scientists and engineers most frequently work with numbers and numerical data expressed in the usual base 10 or decimal number system. In contrast to base , the base 10 number system consists of strings of digits that are allowed to be one of , , , , , , , , , or . For example, in base the string stands for      "
},
{
  "id": "exercises-other_logarithms-1-3",
  "level": "2",
  "url": "sec-other_logarithms.html#exercises-other_logarithms-1-3",
  "type": "Exercise",
  "number": "6.4.2.1",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-other_logarithms-1-4",
  "level": "2",
  "url": "sec-other_logarithms.html#exercises-other_logarithms-1-4",
  "type": "Exercise",
  "number": "6.4.2.2",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-other_logarithms-1-5",
  "level": "2",
  "url": "sec-other_logarithms.html#exercises-other_logarithms-1-5",
  "type": "Exercise",
  "number": "6.4.2.3",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-other_logarithms-2-3",
  "level": "2",
  "url": "sec-other_logarithms.html#exercises-other_logarithms-2-3",
  "type": "Exercise",
  "number": "6.4.2.4",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-other_logarithms-2-4",
  "level": "2",
  "url": "sec-other_logarithms.html#exercises-other_logarithms-2-4",
  "type": "Exercise",
  "number": "6.4.2.5",
  "title": "",
  "body": "      "
},
{
  "id": "exercises-other_logarithms-2-5",
  "level": "2",
  "url": "sec-other_logarithms.html#exercises-other_logarithms-2-5",
  "type": "Exercise",
  "number": "6.4.2.6",
  "title": "",
  "body": "      "
},
{
  "id": "sec-modeling",
  "level": "1",
  "url": "sec-modeling.html",
  "type": "Section",
  "number": "6.5",
  "title": "Modeling with Exponential Functions",
  "body": " Modeling with Exponential Functions   Exponential functions are of interest to scientists because they are useful in modeling natural phenomena. In this section, we explore some examples that demonstrate how exponential functions can be used for modeling.    Exponential Growth   Population Growth  A biologist observes a population over a six year period. The biologist measures the size of the observed population at the beginning and end of each of the years. In an effort to understand how the population is changing, the biologist records the year-to-year change as a numeric value and as a percentage of the initial population for the year.   Observed Population by Year         Year  Initial Population  Final Population  Change  Percent Change                                               Using the table, the biologist notices the following relations amongst the population sizes This leads the biologist to conclude that the size of the population can be measured with the exponential function where is the amount of time in years that has elapsed. This function agrees with the observations for , and predicts the size of the population at the end of the seventh year will be     Compound Interest  Your local bank offers a savings account with a annual interest that is compounded monthly. This means the bank will add of your current balance to your account every month. In other words, your balance grows at a rate of  per month .  The growth factor for the exponential function that models the amount of money in the account after  months is Assuming you deposit into a savings account, the balance of the account after  months is given by the function   Customarily, one measures investments as a function of the number of years that have elapsed, rather than months. Since there are months in a year, we compress the time scale by a factor of to obtain the function that measures the amount of money in the account after  years .  The table below shows the amount of money in the account for a five year period, with all figures rounded to two decimal places.   Amount of Money in Savings Account         Year  Initial Amount ( )  Final Amount ( )  Change ( )  Growth Rate (Annual)                                        Note that the growth factor for this function is , so the growth rate is slightly higher than the interest rate ( ).   In general, we can model compound interest using the following formula.   Compound Interest Formula   Assume dollars are invested in an account at an annual interest rate of that is compounded times each year. The amount of money in the account after years is The growth rate for this function is which measures the increase in the balance over one year as a percentage of the previous balance.    For interest that compounds continuously , we have the following formula.   Continuously Compounding Interest Formula   Assume dollars are invested in an account at an annual interest rate of that is compounded continuously . The amount of money in the account after years is The growth rate for this function is , which measures the increase in the balance over one year as a percentage of the previous balance.     We can always express compounding interest as continuously compounding interest using the logarithm.    Converting to Continuously Compounding Interest   As we saw in , we can model the balance of a savings account with principal investment of at an annual interest rate of compounded monthly with the function Since the growth factor of this function is , we have and thus we can rewrite with base as       Exponential Decay   Half-Life  The half-life of the radioactive isotope technetium-99m is hours . Assume we start with a sample of grams of technetium-99m. The table below lists the amount at the beginning and the end of each six hour period over the course of a day.   Amount of technetium-99m over 24 hours         Period  Initial Amount (grams)  Final Amount (grams)  Change (grams)  Percent Change                                 We can model the amount of the sample remaining as a function of the number of hour periods that have passed using the exponential function However, it would be more convenient to model the amount of the sample as a function of the number of hours that have passed. To do this, we first recognize that hour is of a period. We can stretch the time scale by a factor of to obtain the function that measures the amount of the technetium-99m sample remaining after hours have elapsed. Using this function, we have recorded the amount remaining after each hour for the first six hour period in the table below.   Amount of technetium-99m over 24 hours       Hour  Amount Remaining (grams)  Percent Change                                        The population of a city is measured once every decade. A table of census data is given below. Find a function, , of years that models the population. Use your function to estimate the population in the year 2024.   Census data      Year  Population                                 A substance decays by losing half of its mass every 30 years. Assume the initial sample is grams. Find a function that models the mass of the sample after years. How much of the material will remain after years? Round your answer to two decimal places.      The number of bacteria in a culture triples every six hours. Find a function that models the number of bacteria in the culture after hours. How many bacteria will be present in the culture after hours?      The local bank offers an investment account with an annual interest rate of that compounds four times per year. Assume you invest . Find a function that models the amount of money in the account after years. How much money will be in the account after 17 months?     "
},
{
  "id": "example-exp_growth",
  "level": "2",
  "url": "sec-modeling.html#example-exp_growth",
  "type": "Example",
  "number": "6.5.1",
  "title": "Population Growth.",
  "body": " Population Growth  A biologist observes a population over a six year period. The biologist measures the size of the observed population at the beginning and end of each of the years. In an effort to understand how the population is changing, the biologist records the year-to-year change as a numeric value and as a percentage of the initial population for the year.   Observed Population by Year         Year  Initial Population  Final Population  Change  Percent Change                                               Using the table, the biologist notices the following relations amongst the population sizes This leads the biologist to conclude that the size of the population can be measured with the exponential function where is the amount of time in years that has elapsed. This function agrees with the observations for , and predicts the size of the population at the end of the seventh year will be   "
},
{
  "id": "example-compound_interest",
  "level": "2",
  "url": "sec-modeling.html#example-compound_interest",
  "type": "Example",
  "number": "6.5.3",
  "title": "Compound Interest.",
  "body": " Compound Interest  Your local bank offers a savings account with a annual interest that is compounded monthly. This means the bank will add of your current balance to your account every month. In other words, your balance grows at a rate of  per month .  The growth factor for the exponential function that models the amount of money in the account after  months is Assuming you deposit into a savings account, the balance of the account after  months is given by the function   Customarily, one measures investments as a function of the number of years that have elapsed, rather than months. Since there are months in a year, we compress the time scale by a factor of to obtain the function that measures the amount of money in the account after  years .  The table below shows the amount of money in the account for a five year period, with all figures rounded to two decimal places.   Amount of Money in Savings Account         Year  Initial Amount ( )  Final Amount ( )  Change ( )  Growth Rate (Annual)                                        Note that the growth factor for this function is , so the growth rate is slightly higher than the interest rate ( ).  "
},
{
  "id": "formula-compound_interest",
  "level": "2",
  "url": "sec-modeling.html#formula-compound_interest",
  "type": "Formula",
  "number": "6.5.5",
  "title": "Compound Interest Formula.",
  "body": " Compound Interest Formula   Assume dollars are invested in an account at an annual interest rate of that is compounded times each year. The amount of money in the account after years is The growth rate for this function is which measures the increase in the balance over one year as a percentage of the previous balance.   "
},
{
  "id": "formula-cont_compound_interest",
  "level": "2",
  "url": "sec-modeling.html#formula-cont_compound_interest",
  "type": "Formula",
  "number": "6.5.6",
  "title": "Continuously Compounding Interest Formula.",
  "body": " Continuously Compounding Interest Formula   Assume dollars are invested in an account at an annual interest rate of that is compounded continuously . The amount of money in the account after years is The growth rate for this function is , which measures the increase in the balance over one year as a percentage of the previous balance.   "
},
{
  "id": "subsec-exponential_growth-8",
  "level": "2",
  "url": "sec-modeling.html#subsec-exponential_growth-8",
  "type": "Remark",
  "number": "6.5.7",
  "title": "",
  "body": " We can always express compounding interest as continuously compounding interest using the logarithm.  "
},
{
  "id": "subsec-exponential_growth-9",
  "level": "2",
  "url": "sec-modeling.html#subsec-exponential_growth-9",
  "type": "Example",
  "number": "6.5.8",
  "title": "Converting to Continuously Compounding Interest.",
  "body": " Converting to Continuously Compounding Interest   As we saw in , we can model the balance of a savings account with principal investment of at an annual interest rate of compounded monthly with the function Since the growth factor of this function is , we have and thus we can rewrite with base as    "
},
{
  "id": "example-exp_decay",
  "level": "2",
  "url": "sec-modeling.html#example-exp_decay",
  "type": "Example",
  "number": "6.5.9",
  "title": "Half-Life.",
  "body": " Half-Life  The half-life of the radioactive isotope technetium-99m is hours . Assume we start with a sample of grams of technetium-99m. The table below lists the amount at the beginning and the end of each six hour period over the course of a day.   Amount of technetium-99m over 24 hours         Period  Initial Amount (grams)  Final Amount (grams)  Change (grams)  Percent Change                                 We can model the amount of the sample remaining as a function of the number of hour periods that have passed using the exponential function However, it would be more convenient to model the amount of the sample as a function of the number of hours that have passed. To do this, we first recognize that hour is of a period. We can stretch the time scale by a factor of to obtain the function that measures the amount of the technetium-99m sample remaining after hours have elapsed. Using this function, we have recorded the amount remaining after each hour for the first six hour period in the table below.   Amount of technetium-99m over 24 hours       Hour  Amount Remaining (grams)  Percent Change                                   "
},
{
  "id": "exercises-modeling-1",
  "level": "2",
  "url": "sec-modeling.html#exercises-modeling-1",
  "type": "Exercise",
  "number": "6.5.3.1",
  "title": "",
  "body": "  The population of a city is measured once every decade. A table of census data is given below. Find a function, , of years that models the population. Use your function to estimate the population in the year 2024.   Census data      Year  Population                              "
},
{
  "id": "exercises-modeling-2",
  "level": "2",
  "url": "sec-modeling.html#exercises-modeling-2",
  "type": "Exercise",
  "number": "6.5.3.2",
  "title": "",
  "body": "  A substance decays by losing half of its mass every 30 years. Assume the initial sample is grams. Find a function that models the mass of the sample after years. How much of the material will remain after years? Round your answer to two decimal places.   "
},
{
  "id": "exercises-modeling-3",
  "level": "2",
  "url": "sec-modeling.html#exercises-modeling-3",
  "type": "Exercise",
  "number": "6.5.3.3",
  "title": "",
  "body": "  The number of bacteria in a culture triples every six hours. Find a function that models the number of bacteria in the culture after hours. How many bacteria will be present in the culture after hours?   "
},
{
  "id": "exercises-modeling-4",
  "level": "2",
  "url": "sec-modeling.html#exercises-modeling-4",
  "type": "Exercise",
  "number": "6.5.3.4",
  "title": "",
  "body": "  The local bank offers an investment account with an annual interest rate of that compounds four times per year. Assume you invest . Find a function that models the amount of money in the account after years. How much money will be in the account after 17 months?   "
},
{
  "id": "appendix-list_of_symbols",
  "level": "1",
  "url": "appendix-list_of_symbols.html",
  "type": "Appendix",
  "number": "A",
  "title": "List of Symbols",
  "body": " List of Symbols   "
},
{
  "id": "sec-graphs-polynomials",
  "level": "1",
  "url": "sec-graphs-polynomials.html",
  "type": "Section",
  "number": "B.1",
  "title": "Polynomials",
  "body": " Polynomials   The graph of .   A line through the origin that rises from left to right.   The graph of is a straight line passing through the origin with slope 1.  It rises at a 45 degree angle, passing through points such as , , , and .  The line continues without bound in both directions, so there are no endpoints.     f(x)=x       (0,0)         The graph of .   A U-shaped curve opening upward with its lowest point at the origin.   The graph of is a parabola that opens upward with its vertex at the origin .  The curve is symmetric about the y-axis and passes through , , , and .  All -values are nonnegative, and the curve rises without bound as moves away from 0 in either direction.     f(x)=x^2       (0,0)         the graph of  The graph of .   A curve that rises from left to right, flattening at the origin.   The graph of passes through the origin , where it flattens briefly before continuing.  It lies below the x-axis for negative and above the x-axis for positive .  The curve passes through and , and it rises steeply, falling without bound to the left and rising without bound to the right.     f(x)=x^3       (0,0)         The graph of .   A flat-bottomed U-shaped curve opening upward with its lowest point at the origin.   The graph of has its lowest point at the origin and opens upward.  The curve is symmetric about the y-axis and passes through and .  It is flatter than the parabola near the origin and steeper away from it, and it rises without bound in both directions.     f(x)=x^4       (0,0)         The graph of .   A curve that rises from left to right, very flat at the origin and steep away from it.   The graph of passes through the origin , where it is very flat.  It lies below the x-axis for negative and above the x-axis for positive , passing through and .  It is flatter than near the origin and steeper away from it, falling without bound to the left and rising without bound to the right.     f(x)=x^5       (0,0)        "
},
{
  "id": "fig-line",
  "level": "2",
  "url": "sec-graphs-polynomials.html#fig-line",
  "type": "Figure",
  "number": "B.1.1",
  "title": "",
  "body": " The graph of .   A line through the origin that rises from left to right.   The graph of is a straight line passing through the origin with slope 1.  It rises at a 45 degree angle, passing through points such as , , , and .  The line continues without bound in both directions, so there are no endpoints.     f(x)=x       (0,0)       "
},
{
  "id": "fig-parabola",
  "level": "2",
  "url": "sec-graphs-polynomials.html#fig-parabola",
  "type": "Figure",
  "number": "B.1.2",
  "title": "",
  "body": " The graph of .   A U-shaped curve opening upward with its lowest point at the origin.   The graph of is a parabola that opens upward with its vertex at the origin .  The curve is symmetric about the y-axis and passes through , , , and .  All -values are nonnegative, and the curve rises without bound as moves away from 0 in either direction.     f(x)=x^2       (0,0)       "
},
{
  "id": "fig-cubic",
  "level": "2",
  "url": "sec-graphs-polynomials.html#fig-cubic",
  "type": "Figure",
  "number": "B.1.3",
  "title": "the graph of <span class=\"process-math\">\\(y = x^3\\)<\/span>",
  "body": " the graph of  The graph of .   A curve that rises from left to right, flattening at the origin.   The graph of passes through the origin , where it flattens briefly before continuing.  It lies below the x-axis for negative and above the x-axis for positive .  The curve passes through and , and it rises steeply, falling without bound to the left and rising without bound to the right.     f(x)=x^3       (0,0)       "
},
{
  "id": "fig-quartic",
  "level": "2",
  "url": "sec-graphs-polynomials.html#fig-quartic",
  "type": "Figure",
  "number": "B.1.4",
  "title": "",
  "body": " The graph of .   A flat-bottomed U-shaped curve opening upward with its lowest point at the origin.   The graph of has its lowest point at the origin and opens upward.  The curve is symmetric about the y-axis and passes through and .  It is flatter than the parabola near the origin and steeper away from it, and it rises without bound in both directions.     f(x)=x^4       (0,0)       "
},
{
  "id": "fig-quintic",
  "level": "2",
  "url": "sec-graphs-polynomials.html#fig-quintic",
  "type": "Figure",
  "number": "B.1.5",
  "title": "",
  "body": " The graph of .   A curve that rises from left to right, very flat at the origin and steep away from it.   The graph of passes through the origin , where it is very flat.  It lies below the x-axis for negative and above the x-axis for positive , passing through and .  It is flatter than near the origin and steeper away from it, falling without bound to the left and rising without bound to the right.     f(x)=x^5       (0,0)       "
},
{
  "id": "sec-graphs-roots",
  "level": "1",
  "url": "sec-graphs-roots.html",
  "type": "Section",
  "number": "B.2",
  "title": "Roots",
  "body": " Roots   The graph of .   A curve starting at the origin and rising slowly to the right.   The graph of starts at the origin and is defined only for greater than or equal to 0.  It rises to the right, passing through and , and it becomes less steep as increases.  The curve is vertical at the origin and rises without bound, though slowly.     f(x)=sqrt(x)       (0,0)         The graph of .   A curve through the origin rising from left to right, steep at the origin and flattening out.   The graph of passes through the origin and is defined for all real numbers .  It passes through and , so it lies below the x-axis for negative and above it for positive .  The curve is vertical at the origin and becomes less steep as moves away from 0 in either direction.     f(x)=cbrt(x)       (0,0)         The graph of .   A curve starting at the origin and rising to the right, steeper than the square root.   The graph of starts at the origin and is defined only for greater than or equal to 0.  It passes through , and it rises to the right while becoming less steep as increases.  The curve is vertical at the origin and rises without bound, though very slowly.     f(x)=x^(1\/4)       (0,0)         The graph of .   A curve through the origin rising from left to right, steep at the origin and flattening out.   The graph of passes through the origin and is defined for all real numbers .  It passes through and , so it lies below the x-axis for negative and above it for positive .  The curve is vertical at the origin and becomes less steep as moves away from 0 in either direction.     f(x)=copysign(abs(x)^(1\/5),x)       (0,0)        "
},
{
  "id": "fig-sq_root",
  "level": "2",
  "url": "sec-graphs-roots.html#fig-sq_root",
  "type": "Figure",
  "number": "B.2.1",
  "title": "",
  "body": " The graph of .   A curve starting at the origin and rising slowly to the right.   The graph of starts at the origin and is defined only for greater than or equal to 0.  It rises to the right, passing through and , and it becomes less steep as increases.  The curve is vertical at the origin and rises without bound, though slowly.     f(x)=sqrt(x)       (0,0)       "
},
{
  "id": "fig-cube_root",
  "level": "2",
  "url": "sec-graphs-roots.html#fig-cube_root",
  "type": "Figure",
  "number": "B.2.2",
  "title": "",
  "body": " The graph of .   A curve through the origin rising from left to right, steep at the origin and flattening out.   The graph of passes through the origin and is defined for all real numbers .  It passes through and , so it lies below the x-axis for negative and above it for positive .  The curve is vertical at the origin and becomes less steep as moves away from 0 in either direction.     f(x)=cbrt(x)       (0,0)       "
},
{
  "id": "fig-fourth_root",
  "level": "2",
  "url": "sec-graphs-roots.html#fig-fourth_root",
  "type": "Figure",
  "number": "B.2.3",
  "title": "",
  "body": " The graph of .   A curve starting at the origin and rising to the right, steeper than the square root.   The graph of starts at the origin and is defined only for greater than or equal to 0.  It passes through , and it rises to the right while becoming less steep as increases.  The curve is vertical at the origin and rises without bound, though very slowly.     f(x)=x^(1\/4)       (0,0)       "
},
{
  "id": "fig-fifth_root",
  "level": "2",
  "url": "sec-graphs-roots.html#fig-fifth_root",
  "type": "Figure",
  "number": "B.2.4",
  "title": "",
  "body": " The graph of .   A curve through the origin rising from left to right, steep at the origin and flattening out.   The graph of passes through the origin and is defined for all real numbers .  It passes through and , so it lies below the x-axis for negative and above it for positive .  The curve is vertical at the origin and becomes less steep as moves away from 0 in either direction.     f(x)=copysign(abs(x)^(1\/5),x)       (0,0)       "
},
{
  "id": "sec-graphs-rational_functions",
  "level": "1",
  "url": "sec-graphs-rational_functions.html",
  "type": "Section",
  "number": "B.3",
  "title": "Rational Functions",
  "body": " Rational Functions   The graph of .   Two curves, one in the first quadrant and one in the third, approaching both axes.   The graph of has two separate pieces, one in the first quadrant and one in the third quadrant.  It passes through and , and it has no -intercept or -intercept.  The y-axis (the line ) is a vertical asymptote and the x-axis (the line ) is a horizontal asymptote.  The right piece decreases from very large values near toward 0 as grows, and the left piece falls from near 0 toward very negative values as approaches 0 from the left.     f(x)=1\/x             The graph of .   Two curves above the x-axis, one on each side of the y-axis, both approaching the axes.   The graph of has two separate pieces that both lie above the x-axis, one for negative and one for positive .  The curve is symmetric about the y-axis and passes through and , and it has no -intercept or -intercept.  The y-axis (the line ) is a vertical asymptote, where the curve rises without bound on both sides, and the x-axis (the line ) is a horizontal asymptote.     f(x)=1\/x^2             The graph of .   Two curves, one in the first quadrant and one in the third, approaching both axes.   The graph of has two separate pieces, one in the first quadrant and one in the third quadrant.  It passes through and , and it has no -intercept or -intercept.  The y-axis (the line ) is a vertical asymptote and the x-axis (the line ) is a horizontal asymptote.  The curve is closer to the axes than the graph of , falling toward 0 more quickly as moves away from 0.     f(x)=1\/x^3             The graph of .   Two curves above the x-axis, one on each side of the y-axis, both approaching the axes.   The graph of has two separate pieces that both lie above the x-axis, one for negative and one for positive .  The curve is symmetric about the y-axis and passes through and , and it has no -intercept or -intercept.  The y-axis (the line ) is a vertical asymptote, where the curve rises without bound on both sides, and the x-axis (the line ) is a horizontal asymptote.  The curve hugs the axes more tightly than the graph of .     f(x)=1\/x^4             The graph of .   Two curves, one in the first quadrant and one in the third, approaching both axes.   The graph of has two separate pieces, one in the first quadrant and one in the third quadrant.  It passes through and , and it has no -intercept or -intercept.  The y-axis (the line ) is a vertical asymptote and the x-axis (the line ) is a horizontal asymptote.  The curve hugs the axes more tightly than the graph of .     f(x)=1\/x^5            "
},
{
  "id": "fig-1_x",
  "level": "2",
  "url": "sec-graphs-rational_functions.html#fig-1_x",
  "type": "Figure",
  "number": "B.3.1",
  "title": "",
  "body": " The graph of .   Two curves, one in the first quadrant and one in the third, approaching both axes.   The graph of has two separate pieces, one in the first quadrant and one in the third quadrant.  It passes through and , and it has no -intercept or -intercept.  The y-axis (the line ) is a vertical asymptote and the x-axis (the line ) is a horizontal asymptote.  The right piece decreases from very large values near toward 0 as grows, and the left piece falls from near 0 toward very negative values as approaches 0 from the left.     f(x)=1\/x           "
},
{
  "id": "fig-1_x_2",
  "level": "2",
  "url": "sec-graphs-rational_functions.html#fig-1_x_2",
  "type": "Figure",
  "number": "B.3.2",
  "title": "",
  "body": " The graph of .   Two curves above the x-axis, one on each side of the y-axis, both approaching the axes.   The graph of has two separate pieces that both lie above the x-axis, one for negative and one for positive .  The curve is symmetric about the y-axis and passes through and , and it has no -intercept or -intercept.  The y-axis (the line ) is a vertical asymptote, where the curve rises without bound on both sides, and the x-axis (the line ) is a horizontal asymptote.     f(x)=1\/x^2           "
},
{
  "id": "fig-1_x_3",
  "level": "2",
  "url": "sec-graphs-rational_functions.html#fig-1_x_3",
  "type": "Figure",
  "number": "B.3.3",
  "title": "",
  "body": " The graph of .   Two curves, one in the first quadrant and one in the third, approaching both axes.   The graph of has two separate pieces, one in the first quadrant and one in the third quadrant.  It passes through and , and it has no -intercept or -intercept.  The y-axis (the line ) is a vertical asymptote and the x-axis (the line ) is a horizontal asymptote.  The curve is closer to the axes than the graph of , falling toward 0 more quickly as moves away from 0.     f(x)=1\/x^3           "
},
{
  "id": "fig-1_x_4",
  "level": "2",
  "url": "sec-graphs-rational_functions.html#fig-1_x_4",
  "type": "Figure",
  "number": "B.3.4",
  "title": "",
  "body": " The graph of .   Two curves above the x-axis, one on each side of the y-axis, both approaching the axes.   The graph of has two separate pieces that both lie above the x-axis, one for negative and one for positive .  The curve is symmetric about the y-axis and passes through and , and it has no -intercept or -intercept.  The y-axis (the line ) is a vertical asymptote, where the curve rises without bound on both sides, and the x-axis (the line ) is a horizontal asymptote.  The curve hugs the axes more tightly than the graph of .     f(x)=1\/x^4           "
},
{
  "id": "fig-1_x_5",
  "level": "2",
  "url": "sec-graphs-rational_functions.html#fig-1_x_5",
  "type": "Figure",
  "number": "B.3.5",
  "title": "",
  "body": " The graph of .   Two curves, one in the first quadrant and one in the third, approaching both axes.   The graph of has two separate pieces, one in the first quadrant and one in the third quadrant.  It passes through and , and it has no -intercept or -intercept.  The y-axis (the line ) is a vertical asymptote and the x-axis (the line ) is a horizontal asymptote.  The curve hugs the axes more tightly than the graph of .     f(x)=1\/x^5           "
},
{
  "id": "sec-graphs-miscellaneous_functions",
  "level": "1",
  "url": "sec-graphs-miscellaneous_functions.html",
  "type": "Section",
  "number": "B.4",
  "title": "Miscellaneous Functions",
  "body": " Miscellaneous Functions   The graph of .   A V-shaped graph with its corner at the origin.   The graph of is V-shaped with its lowest point, a sharp corner, at the origin .  It consists of the line for less than 0 and the line for greater than or equal to 0.  The graph is symmetric about the y-axis, passes through and , and all -values are nonnegative.     f(x)=abs(x)       (0,0)        "
},
{
  "id": "fig-abs_val",
  "level": "2",
  "url": "sec-graphs-miscellaneous_functions.html#fig-abs_val",
  "type": "Figure",
  "number": "B.4.1",
  "title": "",
  "body": " The graph of .   A V-shaped graph with its corner at the origin.   The graph of is V-shaped with its lowest point, a sharp corner, at the origin .  It consists of the line for less than 0 and the line for greater than or equal to 0.  The graph is symmetric about the y-axis, passes through and , and all -values are nonnegative.     f(x)=abs(x)       (0,0)       "
},
{
  "id": "backmatter-references",
  "level": "1",
  "url": "backmatter-references.html",
  "type": "References",
  "number": "",
  "title": "References",
  "body": "  Centers for Disease Control  What is Radiation? Properties of Radioactive Isotopes    https:\/\/www.cdc.gov\/nceh\/radiation\/isotopes.html#halflife   "
},
{
  "id": "backmatter-index",
  "level": "1",
  "url": "backmatter-index.html",
  "type": "Index",
  "number": "",
  "title": "Index",
  "body": " Index   "
},
{
  "id": "backmatter-colophon",
  "level": "1",
  "url": "backmatter-colophon.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": " This book was authored in PreTeXt .  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
