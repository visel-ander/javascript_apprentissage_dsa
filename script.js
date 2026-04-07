// let tableau = ['visel','josuer','ingrid','cyril','ruth'];

// // tableau.pop();

// // tableau.sort()

// // console.log(tableau.indexOf('visel'))

// // for(let i in tableau){
// //     console.log(tableau[i

// //     ])
// // }
// let t = tableau.join()

// t.search()
// console.log(t)
// let maChaine = "CoucOu";
// let regex1 = /[A-Z]/g;
// let regex2 = /[.]/g;
// let t = maChaine.search(regex1)
// console.log(maChaine.search(regex1)); // Renvoie 0, la position de la première majuscule
// console.log(maChaine.search(regex2));

// console.log(maChaine[t])

// console.log(getFullYear())


// **************************** SORTING ALGORITHME ******************************************************

// INSERTION SORT 

    // function insertionSort(tab){
    //     for(i=1 ; i < tab.length ; i++){
    //         let temp = tab[i];
    //         let j = i - 1;
    //         while(j >= 0 && tab[j] > temp){
    //             tab[j + 1] = tab[j];
    //             j--;
    //         }
    //         tab[j + 1] = temp;
    //     }
    //     return tab;
    // };
// console.log(insertionSort([10,3,4,10,1,35,12]))


// touver le plus petit elementd'un tableau

    // let arr1 = [11,3,4,5,12];

    // min = arr1[0];
    // for(let i = 0; i < arr1.length ; i++){
    //     if(arr1[i] < min){
    //         min = arr1[i];
    //     }
    // }
    // console.log(min)

// SELECTION SORT

    // let arr = [12,11,1,10,14,3]
    // let min;
    // for(let i = 0; i < arr.length ; i++){
    //     let temp;
    //     let j = i + 1;
    //     min = arr[i] ;
    //     let min_index;
    //     while( j < arr.length){
    //         if(arr[j] < min){
    //             min = arr[j];
    //             min_index = j;
    //         };
    //         j++;
    //     }
    //     if(i !== (arr.length - 1)){
    //         temp = arr[i];
    //         arr[i] = min;
    //         arr[min_index] = temp;
    //     }
    // }

    // // console.log(min);
    // console.log(arr);

// SWAPPING FUNCTION

// function swape(a,b){
//     let c = a;
//     a = b;
//     b = c;
//     return [a,b];
// }


// console.log(swape(10,15));

//  BUBBLE SORT
/* faire la  */ 
// let arr = [12,11,5,7,9,17,1]
// let count;
// for(let i = 0; i < arr.length; i++){
//     let j = i + 1;
//     let temp;
//     // if(arr[i] > arr[j]){
//     //     temp = arr[i];
//     //     arr[i] = arr[j];
//     //     arr[j] = temp
//     // }
//     while(arr[i] > arr[j]){
//         temp = arr[i];
//         arr[i] = arr[j];
//         arr[j] = temp ;
//         j++;
//     }
//     // j = 0;
// }

// console.log(arr)

// for(let i = 0; i < arr.length ; i++){
//     for(let j = 0; j < arr.length ; j++){
//         let k = j + 1;
//         let temp;
//         if(arr[j] > arr[k] && k <= (arr.length - 1 - i)){
//             temp = arr[j];
//             arr[j] = arr[k];
//             arr[k] = temp
//         }
//     }
// }

// console.log(arr)

// QUICK SORT
    // let arr = [7,6,10,5,9,2,1,15,7];
    // let pivot;
    // let temp ;
    // let lb = 0;
    // let start = 0;
    // let ub = arr.length - 1
    // let end = arr.length - 1

    // for(let i = 0 ; i < arr.length ; i++){

        // while(start < end){
        //     pivot = arr[0];
        //     if( arr[start] <= pivot ){
        //         start++;
        //         // console.log('o')
        //     }else if( arr[end] > pivot ){
        //         end--;
        //     }
        //      temp = arr[start];
        //     arr[start] = arr[end];
        //     arr[end] = temp

        //     console.log(arr, "elements changés start " + arr[start] +" end "+ arr[end])
        // }
        // temp = arr[0];
        // arr[0] = arr[end];
        // arr[end] = temp
    // }

    // function partition(a, lb, ub){
    //     let temp;
    //     let pivot = a[lb];
    //     let start = lb;
    //     let end = ub;
    //     while(start < end ){
    //         while(a[start] <= pivot){
    //             start++;
    //         }
    //         while(a[end] > pivot){
    //             end--;
    //         }
    //         if(start < end){
    //             temp = arr[start];
    //             arr[start] = arr[end];
    //             arr[end] = temp
    //         }
    //     }
    //     temp = arr[lb];
    //     arr[lb] = arr[end];
    //     arr[end] = temp;
    //     return end
    // }

    // function quickSort( A, lb, ub){
    //     if(lb < ub){
    //         let  loc = partition(A, lb, ub);
    //         quickSort(A, lb, loc - 1);
    //         quickSort(A, loc + 1, ub)
    //     }
    //     return A;
    // }
    // console.log(quickSort(arr, 0, 8))

// MERGE SORT
// FIB RECURSIVE FUNCTION

    // 
    
// Factoriel

// function f(n){
// return n == 0 ? 1 : n * f(n - 1);
// }
//   console.log(f(4));
// ************************ leetcode problems ************************************

//  TWO SUM

// let arr = [3,4,5,6,8];
// let target = 10; 
    // function TwoSum(arr,target ){

    //     for(let i = 0; i <  arr.length; i++){
    //         let f = arr[i];
    //         let flag = 0;
    //         let result;
    //         let j = 0;
    //         while(j < arr.length){
    //             if(j == i){
                    
    //             }else{
    //                 result = f + arr[j];
    //                 if(result == target){
    //                     return [i,j]
    //                 }
    //             }
    //             j++;
    //         }
    //         // if(flag !== 0){
    //         //     break;
    //         // }
    //     }
    // }

    // console.log(TwoSum([2,7,11,15],9))

// IS PALINDRONE NUMBER
// function is_palindrone(palin){
//     // convertir le nombre en chaine de caractere
//     palin +="";
//     // tableau vide pour inserer chaque caractere
//     let arr = [];
//     // boucle pour inserer chaque caractere dans le tableau vide
//     for(let i = 0; i < palin.length; i++){
//         arr.push(palin[i]);
//     }
//     // index du dernier et du premier element dans le tableau
//     let left = 0;
//     let right = arr.length - 1;
//     // boucle pour verifier si les 2 extremiter corresponde
//     //  si elles correspondent on passe aux element plus en interne
//     //  et ainsi de suite jusqu'a ce que les 2 extremiter se croise puis on sort
//     //  de la boucle
//     while(left < right){
//         if( arr[left] != arr[right] ){
//             return false
//         }
//         left++;
//         right--;
//     }  
//     return true   
// }
// version ameliorer
// function is_palindrone2(palin){
//     palin +="";
//     let left = 0;
//     let right = palin.length - 1;
//     while(left < right){
//         if( palin[left] != palin[right] ){
//             return false
//         }
//         left++;
//         right--;
//     }  
//     return true  
// }
// console.log(is_palindrone2(123))
// console.log(is_palindrone2(58523))
// console.log(is_palindrone2(12121))
// ROMAN TO INTEGER
    // let number = 'IX';
    // let result = 0;
    // let symbol = {
    //     I : 1,
    //     V : 5,
    //     X : 10,
    //     L : 50,
    //     C : 100,
    //     D : 500,
    //     M : 1000
    // };

    // let i = 0
    // for(let j = i + 1; j <= number.length; j++){
    //    if(symbol[number[i]] < symbol[number[j]]){
    //        result -= symbol[number[i]]
    //        console.log(symbol[number[i]] ,i+'-')
    //     }else{
    //         result += symbol[number[i]]
    //         console.log(symbol[number[i]] ,i+'+')
    //    }
    //    i++;
    // }
    // if(number[i] == 'I' && number[i + 1] == 'V'){    
    //     result = 4;
    // }

    // console.log(result)
// Longest common prefix
    // let text = 'jean';
    // let sub = text.substring(1);
    // let sub2 = text.charAt(0);

    // console.log(sub)
    // console.log(sub2)
    // console.log(text)
// Valid Parentheses

    // let s = "()";

    // for(let i = 0; i < s.length ; i = i + 1){
    //     let j = i + 1;

    // }
// SEARCH INSERT POSITION
    // let nums = [1,3,5,6];
    // let target = 5;
    // function search_insert_position(nums, target){
    //     for(let i = 0; i <= nums.length; i++){
    //         if(target == nums[i]){
    //             return i;
    //         }
    //     }
    // }
    // console.log(search_insert_position(nums, target))
    // function searchInsert(nums, target){
    //     let mid;
    //     let left = 0;
    //     let right = nums.length - 1;
    //     while(left <= right){
    //         mid = left + (right - left) / 2;
    //         if(nums[mid] == target){
    //             return mid;
    //         }else if(target < nums[mid]){
    //             right = mid - 1;
    //         }else{
    //             left = mid + 1;
    //         }
    //     }
    //     return left;
    // }
    // console.log(searchInsert(nums,target))

    // length of the last word
    // function length_of_last_word(s){
    //     let arr_of_word = s.split(' ');
    //     return arr_of_word[arr_of_word.length - 1].length
    // }

    // console.log(length_of_last_word('   fly me to the moon '))

    // MERGE SORTED ARRAY
    // let arr1 = [1,2,3];
    // let arr2 = [2,5,6,];
    // let new_arr = [];
    // let i = 0;
    // let j = 0;
    // let k = 0;
    // while(i < arr1.length && j < arr2.length){
    //     if(arr1[i] <= arr2[j]){
    //         new_arr[k] = arr1[i];
    //         i++;
    //         k++;
    //     }
    //     if(arr1[i] > arr2[j]){
    //         new_arr[k] = arr2[j];
    //         j++;
    //         k++;
    //     }

    //     if(i == arr1.length || j == arr2.length){
    //         while(i < arr1.length){
    //             new_arr[k] = arr1[i];
    //             i++;
    //             k++;
    //         }
    //         while(j < arr2.length){
    //             new_arr[k] = arr2[j];
    //             j++;
    //             k++
    //         }
    //     }
    // }

    // console.log(new_arr)
    // best Time to buy and sell stock

    // function max(profit,maxProfit){
    //     return profit > maxProfit ? profit : maxProfit;
    // }
    // function time_to_buy(prices){
    //     let profit;
    //     let maxProfit = 0;
    //     let min = 1000;
    //     for(let i = 0; i < prices.length; i++){
    //        if(prices[i] < min){
    //          min = prices[i];
    //        }
    //        profit =  prices[i] - min
    //        maxProfit = max(profit,maxProfit)
    //     }
    //     return maxProfit
    // }
    // console.log(maxProfit)

    // REVERSE STRING PREFIX
    // function reversePrefix(){
    //     let s = "abcdefg".split('');
    //     let k = 4;
    //     let start = 0;
    //     let end = k;
    //     let temp;
    //     while(start < end){
    //         temp = s[start];
    //         s[start] = s[end];
    //         s[end] = temp;
    //         start++;
    //         end--;
    //     }
    //     console.log(s.join(''));
    // }


    // valid palindrome
//     function is_palin(s){
//         let s_filter = s.match(/[a-z]+/ig);
//         let check_palin = s_filter.join('').toLocaleLowerCase();
//         let right = check_palin.length - 1;
//         let left = 0
    
        
//         while(left < right){
//             if(check_palin[left] != check_palin[right]){
//                 return false;
//             }
//             left++;
//             right--;
//         }
//         return true;
//     }
// console.log(is_palin("A man , a plan , a canal: panama"))
    // const expr = /\d{2}:\d{2}/g;
    // const description = `
    //     00:00 introduction
    //     01:04 symbole
    // `;

    // console.log(description.match(expr))

    // SINGLE NUMBER
        // function single_number(nums){
        //     // la boucle pour avoir chacun des elt du tableau
        //     for(let i = 0; i < nums.length; i++){
        //         // la varible flag c'est pour avoir le compteur 
        //         // des variables avec lequel l'element courant ne match pas
        //         let flag = 0;
        //         // acceder a d'autres elt du tableau pour faire la comparaison
        //         for(let j = 0; j < nums.length; j++){
        //             /**
        //              * si la valeur actuelle est egale a la valeur comparée et que i != j
        //              * cela veut dire que la valeur actuel a ete retrouvé a un autre index
        //              * du coup break
        //              */
        //             if(nums[i] == nums[j] && i != j){
        //                 break;
        //             }
        //             /**
        //              * si la valeur actuelle est different de la valeur comparée et que i != j
        //              * cela veut dire que on n'a pas encore retrouver la valeur un autre endroit
        //              * on continue jusqu'a ce que soit la premiere condition est vrai ou bien onsort
        //              * de la boucle
        //              */
        //             if(nums[i] != nums[j] && i != j){
        //                 flag++
        //             }
        //         }
        //         // quand on sort de la boucle si la condition est vrai cela veut dire que on a comparé
        //         // la valeur actuelle avec tous les autres elt du tableau et un elt similaire n'a
        //         // pas ete trouvé du coup on retourne l'elt en question
        //         if(flag == nums.length - 1){
        //             return nums[i];
        //         }
        //     }
        // }
        // console.log(single_number([5,4,4]))
    // ALL SINGLE NUMBER

    // let nums = [3,4,4,5,1,1]
    // let new_nums = []
    // for(let i = 0; i < nums.length; i++){
    //     let flag = 0;
    //     for(let j = 0; j < nums.length; j++){
    //         if(nums[i] == nums[j] && i != j){
    //             break;
    //         }
    //         if(nums[i] != nums[j] && i != j){
    //            flag++
    //         }
    //     }
    //     if(flag == nums.length - 1){
    //         // console.log(nums[i])
    //         new_nums.push(nums[i]);
    //     }
    // }

    // console.log(new_nums)

    // MAJORITY ELEMENT

    // Minimun Cost To Convert String

    let source = "aaaa";
    let target = "bbbb";
    let original = ["a","c"];
    let changed = ["c","b"];
    let cost  = [1,2];


    // -------------------------------- A mettre dans l'IDE NETBENS---------------------------------------
//     class Node {
// int data;
// Node next;
// Node(int data) { this.data = data; }
// }

// class LinkedList {
// Node head;

// public void reverse() {
// Node previous = null, current = head, next = null;
// while (current != null) {
// next = current.next;
// current.next = previous;
// previous = current;
// current = next;
// }
// head = previous;
// }

// public void display() {
// Node temp = head;
// while (temp != null) {
// System.out.print(temp.data + " -> ");
// temp = temp.next;
// }
// System.out.println("null");
// }
// }


// ------------------------------------------ aficher de facon recursive -----------------------------------------------

// let tab = [3,4,10];

// function afficher(arr){
//     let i = 0;
//     if(i < arr.length){
//         console.log(arr[arr.length])
//     }
//     let 
// }

// -------------------------------- constant window -----------------------------------------------------
// let arr = [-1,2,3,3,4,5,-1];

// const k = 4;
// let l = 0;
// let n = arr.length;
// let r = k - 1;
// let sum = 0;
// let mxsum = 0;

function maxSum(sum1,sum2){
    return sum1 > sum2 ? sum1 : sum2;
}
// while(r < n){
//     for(let i = l; i <= r; i++){
//         sum = sum + arr[i];
//     }
//     mxsum = maxSum(mxsum, sum);
//     l++;
//     r++;
//     sum = 0;
// }

// while(r < n - 1){
//     sum = sum - arr[l];
//     l++;
//     r++
//     sum = sum + arr[r]
//     console.log("the sum is "+sum)
//     mxsum = maxSum(mxsum,sum);
// }

// console.log(mxsum);

// -------------------------------- longest subArray or subString --------------------------

// let arr = [2,5,1,7,10];
// const k = 14;
// const n = arr.length;
// let maxSm = 0;
// let sum;

// for(let i = 0; i <= n-1; i++){
//     sum = 0;
//     for(let j = i; j <= n-1; j++){
//         sum = sum + arr[j];
//         if(sum <= k){
//             maxSm = maxSum(maxSm,j - i + 1);
//         }
//     }
// }

// two pointer
// let arr = [2,5,1,7,10];
// let arr = [2,5,1,10,10]
// //faut egalement faire tes tes avec ce table [2,5,1,10,10]
// const k = 14;
// const n = arr.length;
// let r = 0;
// let l = 0;
// let maxSm = 0;
// let sum = 0;
// let l_in = 0;
// let r_in = 0;
// while(r < n){   
//     if(sum <= k){
//         sum = sum + arr[r];
//     }
//     if(sum  > k){
//         sum = sum - arr[l];
//         l++;
//     }
//     if(sum <= k){
//         l_in = l;
//         r_in = r;
//         maxSm = maxSum(maxSm,r - l + 1)
//         r++;
//     }
//     // est ce possible d'entré dans une boucle infinie
    
//     // if(r == arr.length){
//     //     while(l_in <= r_in){
//     //         console.log(arr[l_in])
//     //         l_in++;
//     //     }
//     // }
// }

// console.log(maxSm)
// console.log("--------------------------------------");
// let l_in2 = 0;
// let r_in2 = 0;
// while(r < n){
//     sum = sum + arr[r];
//     while(sum > k){
//         sum = sum - arr[l];
//         l++;
//     }
//     if(sum <= k){
//        maxSm = maxSum(maxSm, r - l + 1);
//        r++
//     }    
// }

// console.log(maxSm);

// maximun points you can obtein from a card


// function maxCardPoints(arr,k){
//     let n = arr.length;
//     let l = n - k;
//     let r = n - 1;
//     let sum;
//     let maxSum1 = 0;
//     while(r != k){
//         sum = 0;
//         let i = l;
//         let j = 0;
//         while(j < k){
//             sum = sum + arr[i];
//             i = (i + 1) % n;
//             j++;
//         }
//         maxSum1 = maxSum(maxSum1, sum);
//         l = (l+1)%n
//         r = (r+1)%n
//     }   
//     return maxSum1
// }

// console.log(maxCardPoints([6,2,3,4,7,2,1,7,1], 3))

// longest substring without repeating characters

// let s = "cadbzabcd";
// let empty = "";
// let empty_add = empty + s.charAt(0);

// let longest;
// let maxLongest = 0;
// for(let i = 0; i < s.length; i++){
//     longest = "";
//     for(let j = i; j < s.length; j++){
//         if(!longest.includes(s.charAt(j))){
//             longest = longest + s.charAt(j);
//         }else{
//             maxLongest = maxSum(maxLongest, longest.length);
//             break;
//         }
//     }
// }

// console.log(maxLongest)
// with two pointer approch

// let l = 0;
// let r = 0;
// while(){
    
// }

// max Consecutive ones III

// let arr = [1,1,1,0,0,0,1,1,1,1,0];
// const k = 2;
// let l = 0;
// let r = 0;
// let n = arr.length;
// let maxLeng = 0;
// let zero = 0;

// while(r < n){
//     if(arr[r] != 0){
//         maxLeng = maxSum(maxLeng, r - l + 1);
//         r++;
//     }
//     if(arr[r] == 0){
//         zero++
//         if(zero <= k){
//             maxLeng = maxSum(maxLeng, r - l + 1);
//             r++;
//         }
//         if(zero > k){
//             while(arr[l] == 1 || zero > k){
//                 if(arr[l] == 1){
//                     l++;
//                 }
//                 if(arr[l] == 0){
//                     zero--;
//                     l++;
//                     maxLeng = maxSum(maxLeng, r - l + 1);
//                     r++
//                 }
//             }
//         }
//     }
// }

// console.log(maxLeng)

// ------------- finding the occurence of a string ------------

    // function find_the_occurence(haystack, needle){    
    //     let k = needle.length;
    //     let n = haystack.length;
    //     let l = 0;
    //     let r = k - 1;
    //     let str;
    //     let i;
        
    //     while(r < n){
    //         i = l;
    //         str = "";
    //         /** en fait le probleme que j'avais c'etait de faire que i < r - l + 1
    //          * la valeur de i augmentais mais tandis que l'egalité non du  quand i atteignais
    //          * 3 r - l + 1 etait toujours egal 3 et le programme ne rentrais pas dans la 
    //          * boucle la
    //          */
    //         while(i <= ((n - (n-r)))){
    //             str = str + haystack[i];
    //             i++;    
    //         }
    //         if(str == needle){
    //             return l;
    //         }
    //         l++;
    //         r++;    
    //     }
    //     return -1;
    // }

    // let haystack = "butsadsdj";
    // let needle = "sad";
    // let k = needle.length;
    // let i = 0;
    // while(i < haystack.length){
    //     let j = 0;
    //     let reserve = i;
    //     while(haystack[i] == needle[j] && j < k){
    //         i++;//une autre facon de ecrire ca aurait ete de i = i + j
    //         j++
    //     }
    //     i = reserve;
    //     if(j == k){
    //         console.log(i+" c'est pour le caractere "+haystack[i])
    //     }
    //     i++;
    // }

    // let haystack = "butsad";
    // let needle = "sad";
    // let k = needle.length;
    // let i = 0;
    // while(i < haystack.length){
    //     let j = 0;
    //     //l'agorithm si et celui de haut sont pareil j'ai juste changé a la place 
    //     // d'incrementer i le programme incremente juste la valeur de comparaison de
    //     // haystack[i + j] == needle[j]
    //     while(haystack[i + j] == needle[j] && j < k){
    //         j++
    //     }
    //     if(j == k){
    //         console.log(i+" c'est pour le caractere "+haystack[i]+" "+[i + j - 1]+" "+haystack[i + j -1])
    //     }
    //     i++;
    // }

//-------------- remove duplicate---------------

    // 3 eme essaie  mauvaise logique
// // let nums2 = [1,1,2];
// let nums2 = [0,0,0,1,1,1,2,2,3,3,4];
// // let nums2 = [1,2,2,3,3,4];
// let l = 1;
// let r = l + 1;
// let arr = [];
// // console.log(nums2)
// while(r < nums2.length){
//     if(nums2[l] == nums2[r]){
//         if(!arr.includes(nums2[r])){
//             arr.push(nums2[r]);
//         }
//     };    
//     if(nums2[l] != nums2[r]){
//         // nums2[r] = 0
//         if(!arr.includes(nums2[r])){
//             arr.push(nums2[r])
            
//             nums2[l] = nums2[r]; 
//             l++;                
//         }
//     }
//     if(nums2[r] !== 0){
//         nums2[r] =0;
//     }
//     r++;
//     console.log(nums2)
// }


// //let nums = [1,2,2,3,3,4];
// let nums = [0,0,0,1,1,2,2,3,3,4];
// //let nums = [1,1,2];
// let l = 0;

// for (let r = 1; r < nums.length; r++) {
//     if (nums[r] !== nums[l]) {
//         l++;
//         nums[l] = nums[r];
//     }
//     console.log(nums)
// }

// console.log(l + 1); // nombre d'éléments uniques
// console.log(nums.slice(0, l + 1));
//console.log(nums)

// Ton problème vient surtout de la logique utilisée par rapport à ce que demande exactement le problème Remove Duplicates from Sorted Array.

// 👉 Le point clé que tu rates :

// Tu crées un nouveau tableau arr → ❌ interdit dans l’énoncé
// Tu utilises includes → ❌ inutile et coûteux
// Tu modifies nums2 de façon incohérente (indices pas bien gérés)
// 📌 Ce que LeetCode attend vraiment
// Modifier le tableau en place
// Retourner le nombre d’éléments uniques k
// Les k premiers éléments doivent être les uniques
// ❌ Problème dans ton code

// Voici ce qui ne va pas :

// arr est inutile
// includes() rend ton algo en O(n²) au lieu de O(n)
// Tu compares nums2[l] et nums2[r], mais tu ne gères pas correctement la position où écrire
// Tu écris dans nums2[l] sans garantir que c’est la bonne place
// ✅ La bonne logique (simple et efficace)

// 👉 Comme le tableau est trié, les doublons sont côte à côte
// Donc il suffit de comparer avec le dernier élément unique.

// ✔️ Algorithme :
// l = position du dernier élément unique
// r parcourt le tableau
// Si nums[r] != nums[l], on avance l et on copie
// 💡 Code corrigé
// let nums = [1,2,2,3,3,4];

// let l = 0;

// for (let r = 1; r < nums.length; r++) {
//     if (nums[r] !== nums[l]) {
//         l++;
//         nums[l] = nums[r];
//     }
// }

// console.log(l + 1); // nombre d'éléments uniques
// console.log(nums.slice(0, l + 1)); // tableau sans doublons
// 🔍 Exemple avec [1,2,2,3,3,4]

// Étapes :

// l = 0 → 1
// r = 1 → 2 ≠ 1 → écrire → [1,2,...]
// r = 2 → 2 = 2 → skip
// r = 3 → 3 ≠ 2 → écrire → [1,2,3,...]
// r = 4 → 3 = 3 → skip
// r = 5 → 4 ≠ 3 → écrire → [1,2,3,4,...]

// Résultat :

// k = 4
// nums = [1,2,3,4,...]
// ⚡ Pourquoi ça marche mieux ?
// ✅ O(n)
// ✅ Pas de tableau supplémentaire
// ✅ Utilise le fait que le tableau est trié
// 🧠 Résumé

// Ton erreur principale :

// Tu essaies de reconstruire un tableau, alors que le problème demande juste de compacter les éléments uniques en place.

// Si tu veux, je peux te montrer une version étape par étape avec tes trois tableaux pour que tu voies exactement où ton code échoue 👍



    // 2 eme essaie
// let nums2 = [0,0,0,1,1,2,2,3,3,4];
// let l = 0;
// let r = l + 1;

// while(r < nums2.length){
//     if(nums2[l] == nums2[r]){
//         nums2[r] = 0;
//         r++
//     }else{
//         l = r;
//         r++;
//     }
// }
// l = 1;
// r = l;

// while(r < nums2.length){
//     if(nums2[r] == 0){
//         r++;
//     }else{
//         let t = nums2[r];
//         nums2[r] = nums2[l];
//         nums2[l] = t;
//         l++;
//         r++;
//     }
// }

// console.log(nums2)

        // 1 er essaie

// let nums2 = [0,0,0,1,1,2,2,3,3,4];
// let empty_array = [];
// console.log(nums2);
// for(let i = 0; i < nums2.length; i++){
//     if(!empty_array.includes(nums2[i])){
//         empty_array.push(nums2[i])
//     }
// }

// for(let j = 0; j < nums2.length; j++){
//     if(j < empty_array.length){
//         nums2[j] = empty_array[j]
//     }else{
//         nums2[j] = 0
//     }
// }
// console.log(empty_array)
// console.log(nums2);


// ------------------ Merge Sorted Array -----------------------------
// // O(m + n)
// let nums1 = [1,1,1,0,0,0];
// let nums2 = [2,5,6];
// let p = nums1.length - 1;
// let p1 = nums2.length - 1;
// let p2 = nums2.length - 1;

// while(p1 >= 0 && p2 >= 0){
//     if(nums1[p1] > nums2[p2]){
//         nums1[p] = nums1[p1];
//         p1--;
//         p--;
//     }else{
//         nums1[p] = nums2[p2];
//         p2--;
//         p--;
//     }
// }

// while(p2 >= 0){
//     nums1[p] = nums2[p2];
//     p2--;
//     p--
// }

            //--------------- mon code avec un O(m * n)-----------
// let nums1 = [1,1,1,0,0,0];
// let nums2 = [2,5,6];
// let i = nums2.length - 1;
// let j = nums2.length - 1;
// let k = nums1.length - 1;

// while(k >= 0){
//     if(i < 0){
//         while(j >= 0){
//             nums1[k] = nums2[j]
//             j--;
//             k--
//         }
//     }
//     if(j < 0){
//         break;
//     }
//     if(nums2[j] >= nums1[i]){
//         nums1[k] = nums2[j];
//         j--;
//         k--;
//     }
//     if(nums2[j] < nums1[i]){
//        nums1[k] = nums1[i];
//        i--;
//        k--;
//     }
// }
// console.log(nums1)

// les 2 en bas la sont des mauvaise approche
// console.log(nums1)
// console.log("------")
// for(let k = 0; k < nums1.length; k++){
//     if(nums1[i] == 0){
//         while(nums2[j] < nums2.length){
//             nums1[k] = nums2[j];
//             j++;
//             k++
//         }
//     }
//     if(nums1[i] <= nums2[j]){
//         nums1[k] = nums1[i]
//         i++
//     }else{
//         nums1[k] = nums2[j]
//         j++;
//     }
    
//     console.log(nums1)
// }
// console.log("------")
// console.log(nums1)


// let nums1 = [1,2,3,0,0,0];
// let nums2 = [2,5,6];
// let output = [];
// let i = 0;
// let j = 0;

// for(let k = 0; k < nums1.length; k++){
//     if(nums1[i] == 0){
//         while(j < nums2.length){
//             console.log(j+" "+nums2[j], nums2)
//             output[k] = nums2[j];
//             k++
//             j++;
//         }
//     }
//     if(nums1[i] <= nums2[j]){
//         output[k] = nums1[i]
//         i++
//     }else{
//         output[k] = nums2[j]
//         j++;
//     }
//     console.log(output)
// }

// remove element
// function swap(a,b){
//     let c = a;
//     a = b;
//     b = c;
//     return " a : "+a+" b : "+b;
// }
// console.log(swap(10,12))

// let nums = [3,2,2,3];
// //  let nums = [0,1,2,2,3,0,4,2];
// // let nums = [1]
// let val = 3;
// let last = nums.length - 1;
// let i = 0;
// let c = 0;
// while(i < nums.length - c){
//     if(nums[i] == val){
//         while(nums[last] == val && last >= i){
//             last--;
//             c++
//         }
//         let temp = nums[i];
//         nums[i] = nums[last];
//         nums[last] = temp
//         last--;
//         c++;
//     }
//     i++
// }
// console.log(nums)
// console.log(i)

// 2eme essaie

// let nums = [0,1,2,2,3,0,4,2];
// let val = 2;
// let r = nums.length;
// let l = 0;

// while(r > l){
//     if(nums[r] == val){
//         r--
//     }
//     if(nums[l] != ){

//     }
// }

// la bonne solution
// if(nums.length == 0){
//     0
// }
// let j = 0;
// for(let i = 0; i < nums.length; i++){
//     if(nums[i] != val){
//         nums[j] = nums[i];
//         j++
//     }
// }
// return j;

let arr = [2,2,1,1,1,2,2];
let j;
for(let i = 0; i < arr.length; i++){
    j = i + 1;
    while(j < arr.length){

    }

}
