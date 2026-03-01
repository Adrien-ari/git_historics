import { describe, it } from "mocha";
import { isAboveAverage } from "./above.js";
import { expect } from "chai";

describe('test of function above', ()=>{
    it('should return true if mean other is inferior of my average', ()=>{
        expect(isAboveAverage([10,20,5],10)).to.be.false;
    })
    it('should return true if mean other is inferior of my average', ()=>{
        expect(isAboveAverage([10,20,5],20)).is;
    })

})
