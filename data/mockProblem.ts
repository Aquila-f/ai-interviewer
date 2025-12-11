import { FullProblemData } from '../types/problem';

export const MOCK_PROBLEM: FullProblemData = {
  id: "remove-element",
  title: "Remove Element",
  
  description: `Given an integer array nums and an integer val, remove all occurrences of val in nums in-place. The order of the elements may be changed. Then return the number of elements in nums which are not equal to val.

Consider the number of elements in nums which are not equal to val be k, to get accepted, you need to do the following things:

Change the array nums such that the first k elements of nums contain the elements which are not equal to val. The remaining elements of nums are not important as well as the size of nums.
Return k.`,
  
  examples: [
    {
      input: "nums = [3,2,2,3], val = 3",
      output: "2, nums = [2,2,_,_]",
      explanation: "Your function should return k = 2, with the first two elements of nums being 2. It does not matter what you leave beyond the returned k (hence they are underscores)."
    },
    {
      input: "nums = [0,1,2,2,3,0,4,2], val = 2",
      output: "5, nums = [0,1,4,0,3,_,_,_]",
      explanation: "Your function should return k = 5, with the first five elements of nums containing 0, 0, 1, 3, and 4. Note that the five elements can be returned in any order. It does not matter what you leave beyond the returned k (hence they are underscores)."
    }
  ],
  
  constraints: [
    "0 <= nums.length <= 100",
    "0 <= nums[i] <= 50",
    "0 <= val <= 100"
  ],
  
  hints: [
    "Try using two pointers - one for iterating and one for tracking the position to place non-val elements.",
    "Think about what happens when you find an element equal to val. Can you swap it with something?",
    "You don't need to worry about elements beyond the returned length."
  ],
  
  solution: `function removeElement(nums, val) {
  let k = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== val) {
      nums[k] = nums[i];
      k++;
    }
  }
  return k;
}`,
  
  edgeCases: [
    {
      input: "nums = [], val = 1",
      output: "0",
      explanation: "Empty array returns 0."
    },
    {
      input: "nums = [1], val = 1",
      output: "0, nums = [_]",
      explanation: "Single element equal to val."
    }
  ],
  
  followUp: "What if the elements to remove are clustered together? Can you optimize for that case?"
};
